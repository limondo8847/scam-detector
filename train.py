import os
import random
import urllib.request
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader, random_split
from torchvision import transforms
from PIL import Image, ImageDraw

# シード値の固定
def set_seed(seed=42):
    random.seed(seed)
    torch.manual_seed(seed)
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(seed)

# 正常画像の準備（picsum.photosからのダウンロード ＋ フォールバックのダミー生成）
def prepare_normal_images(normal_dir="images/normal", count=35):
    os.makedirs(normal_dir, exist_ok=True)
    existing_files = [f for f in os.listdir(normal_dir) if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))]
    if len(existing_files) >= count:
        print(f"すでに {len(existing_files)} 枚の正常画像が存在するため、ダウンロードをスキップします。")
        return

    needed = count - len(existing_files)
    print(f"{needed} 枚の正常画像を準備します...")

    # picsum.photosからダウンロードを試みる
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
    
    for i in range(needed):
        filename = f"normal_{len(existing_files) + i + 1}.jpg"
        filepath = os.path.join(normal_dir, filename)
        # ランダムな画像を取得するためのURL
        url = f"https://picsum.photos/400/400?sig={random.randint(0, 100000)}"
        success = False
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=5) as response:
                with open(filepath, 'wb') as f:
                    f.write(response.read())
            # 画像が正常に開けるかチェック
            with Image.open(filepath) as img:
                img.verify()
            success = True
            print(f"ダウンロード完了: {filename}")
        except Exception as e:
            print(f"ダウンロード失敗: {filename} (エラー: {e})。代わりにダミー画像を生成します。")
            if os.path.exists(filepath):
                try:
                    os.remove(filepath)
                except Exception:
                    pass
        
        if not success:
            # フォールバック: ダミー画像を生成
            try:
                generate_dummy_image(filepath, seed_val=i)
                print(f"ダミー画像生成完了: {filename}")
            except Exception as e:
                print(f"ダミー画像生成失敗: {e}")

def generate_dummy_image(filepath, seed_val):
    random.seed(seed_val)
    # ランダムな明るい背景色
    base_color = (random.randint(200, 255), random.randint(200, 255), random.randint(200, 255))
    img = Image.new("RGB", (400, 400), color=base_color)
    draw = ImageDraw.Draw(img)
    # 幾何学模様を描画して、単調な画像になるのを防ぐ
    for _ in range(10):
        shape_type = random.choice(["rect", "ellipse", "line"])
        color = (random.randint(50, 180), random.randint(50, 180), random.randint(50, 180))
        x1 = random.randint(10, 390)
        y1 = random.randint(10, 390)
        x2 = random.randint(10, 390)
        y2 = random.randint(10, 390)
        if shape_type == "rect":
            draw.rectangle([min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2)], fill=color, outline=None)
        elif shape_type == "ellipse":
            draw.ellipse([min(x1, x2), min(y1, y2), max(x1, x2), max(y1, y2)], fill=color, outline=None)
        else:
            draw.line([x1, y1, x2, y2], fill=color, width=random.randint(2, 8))
    img.save(filepath, "JPEG")

def collect_dataset(base_dir="images"):
    image_paths = []
    labels = []
    
    # images直下のサブディレクトリを探索
    for item in os.listdir(base_dir):
        path = os.path.join(base_dir, item)
        if os.path.isdir(path):
            # normal フォルダなら 0 (Normal)
            if item.lower() == "normal":
                label = 0
            else:
                # 1〜25、または reported_* などはすべて 1 (Scam)
                label = 1
                
            # 画像ファイルを収集
            for file in os.listdir(path):
                if file.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
                    image_paths.append(os.path.join(path, file))
                    labels.append(label)
                    
    return image_paths, labels

class ScamDataset(Dataset):
    def __init__(self, image_paths, labels, transform=None):
        self.image_paths = image_paths
        self.labels = labels
        self.transform = transform

    def __len__(self):
        return len(self.image_paths)

    def __getitem__(self, idx):
        img_path = self.image_paths[idx]
        label = self.labels[idx]
        try:
            img = Image.open(img_path).convert("RGB")
        except Exception as e:
            # 破損画像対策: 代わりのグレー画像
            img = Image.new("RGB", (224, 224), color=(128, 128, 128))
        
        if self.transform:
            img = self.transform(img)
            
        return img, label

def train_model(epochs=12, batch_size=8, lr=3e-4, model_save_path="scam_detector.pth"):
    set_seed()
    
    # 正常画像の準備（デフォルトで35枚程度）
    prepare_normal_images(count=35)
    
    # データ収集
    image_paths, labels = collect_dataset()
    if not image_paths:
        raise ValueError("学習データ画像が見つかりません。")
        
    num_scam = sum(labels)
    num_normal = len(labels) - num_scam
    print(f"データセット収集完了: 合計 {len(image_paths)} 枚 (詐欺画像: {num_scam} 枚, 正常画像: {num_normal} 枚)")
    
    # データ拡張・前処理の定義
    train_transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.RandomHorizontalFlip(),
        transforms.RandomRotation(15),
        transforms.ColorJitter(brightness=0.2, contrast=0.2),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])
    
    # データセット作成
    dataset = ScamDataset(image_paths, labels, transform=train_transform)
    
    # 訓練用と検証用に分割 (85% / 15%)
    val_size = max(1, int(len(dataset) * 0.15))
    train_size = len(dataset) - val_size
    train_dataset, val_dataset = random_split(dataset, [train_size, val_size])
    
    train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True, drop_last=False)
    val_loader = DataLoader(val_dataset, batch_size=min(batch_size, val_size), shuffle=False)
    
    # デバイス設定
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"使用デバイス: {device}")
    
    # モデルの準備
    try:
        from torchvision.models import mobilenet_v3_small, MobileNet_V3_Small_Weights
        model = mobilenet_v3_small(weights=MobileNet_V3_Small_Weights.DEFAULT)
    except Exception:
        from torchvision.models import mobilenet_v3_small
        model = mobilenet_v3_small(pretrained=True)
        
    # 最終分類層の置き換え (MobileNetV3 Small 用)
    in_features = model.classifier[3].in_features
    model.classifier[3] = nn.Linear(in_features, 2)
    
    model = model.to(device)
    
    # 損失関数とオプティマイザ
    criterion = nn.CrossEntropyLoss()
    optimizer = optim.Adam(model.parameters(), lr=lr)
    
    best_val_loss = float('inf')
    
    for epoch in range(epochs):
        model.train()
        running_loss = 0.0
        correct = 0
        total = 0
        
        for images, targets in train_loader:
            images = images.to(device)
            targets = targets.to(device)
            
            optimizer.zero_grad()
            outputs = model(images)
            loss = criterion(outputs, targets)
            loss.backward()
            optimizer.step()
            
            running_loss += loss.item() * images.size(0)
            _, predicted = outputs.max(1)
            total += targets.size(0)
            correct += predicted.eq(targets).sum().item()
            
        epoch_loss = running_loss / len(train_loader.dataset)
        epoch_acc = correct / total
        
        # 検証
        model.eval()
        val_loss = 0.0
        val_correct = 0
        val_total = 0
        
        with torch.no_grad():
            for images, targets in val_loader:
                images = images.to(device)
                targets = targets.to(device)
                
                outputs = model(images)
                loss = criterion(outputs, targets)
                
                val_loss += loss.item() * images.size(0)
                _, predicted = outputs.max(1)
                val_total += targets.size(0)
                val_correct += predicted.eq(targets).sum().item()
                
        val_epoch_loss = val_loss / len(val_loader.dataset)
        val_epoch_acc = val_correct / val_total
        
        print(f"Epoch [{epoch+1}/{epochs}] "
              f"Train Loss: {epoch_loss:.4f} Acc: {epoch_acc:.4f} | "
              f"Val Loss: {val_epoch_loss:.4f} Acc: {val_epoch_acc:.4f}")
              
        # 最良モデルの保存
        if val_epoch_loss < best_val_loss:
            best_val_loss = val_epoch_loss
            torch.save(model.state_dict(), model_save_path)
            print(f"--> 最良モデルを保存しました (Val Loss: {best_val_loss:.4f})")
            
    # もし最良モデルが一度も保存されなかった場合（あり得ないが安全のため）、最終エポックのモデルを保存
    if not os.path.exists(model_save_path):
        torch.save(model.state_dict(), model_save_path)
        print("--> 最終モデルを保存しました")
        
    print("学習が完了しました。")

if __name__ == '__main__':
    train_model()
