import os
import io
import torch
import torch.nn as nn
from torchvision import transforms
from PIL import Image

class ScamDetector:
    def __init__(self, model_path="scam_detector.pth", threshold=0.85):
        self.model_path = model_path
        self.threshold = threshold
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        self.model = None
        
        # 前処理の定義（学習時と同じリサイズと正規化）
        self.transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
        ])
        
        self.load_model()

    def load_model(self):
        """モデルをロードします。モデルファイルが存在しない場合は自動で初期学習を走らせます。"""
        if not os.path.exists(self.model_path):
            print(f"モデルファイル {self.model_path} が見つかりません。初期学習を開始します...")
            from train import train_model
            train_model(model_save_path=self.model_path)
            
        print(f"モデルを {self.model_path} からロードしています ({self.device})...")
        
        # モデル構造の構築 (train.py と一致させる)
        try:
            from torchvision.models import mobilenet_v3_small, MobileNet_V3_Small_Weights
            model = mobilenet_v3_small(weights=MobileNet_V3_Small_Weights.DEFAULT)
        except Exception:
            from torchvision.models import mobilenet_v3_small
            model = mobilenet_v3_small(pretrained=True)
            
        in_features = model.classifier[3].in_features
        model.classifier[3] = nn.Linear(in_features, 2)
        
        # 重みの読み込み
        state_dict = torch.load(self.model_path, map_location=self.device)
        model.load_state_dict(state_dict)
        model = model.to(self.device)
        model.eval()
        
        self.model = model
        print("モデルのロードが完了しました。")

    def reload_model(self):
        """メモリ上のモデルをディスクから最新の重みで再ロードします。"""
        self.load_model()

    def predict(self, image_data):
        """
        画像が詐欺画像であるかを判定します。
        
        Parameters:
        - image_data: 画像のファイルパス (str) または画像のバイトデータ (bytes / io.BytesIO)
        
        Returns:
        - (is_scam, confidence): 詐欺判定結果 (bool) と、詐欺である確信度 (float) のタプル
        """
        if self.model is None:
            raise RuntimeError("モデルがロードされていません。")
            
        try:
            # 入力データから画像を開く
            if isinstance(image_data, bytes):
                img = Image.open(io.BytesIO(image_data)).convert("RGB")
            elif isinstance(image_data, io.BytesIO):
                img = Image.open(image_data).convert("RGB")
            elif isinstance(image_data, str):
                img = Image.open(image_data).convert("RGB")
            else:
                raise ValueError("未対応の画像データ形式です。")
                
            # 前処理とテンソル変換
            img_tensor = self.transform(img).unsqueeze(0)  # バッチ次元の追加
            img_tensor = img_tensor.to(self.device)
            
            with torch.no_grad():
                outputs = self.model(img_tensor)
                # ソフトマックスで確率に変換
                probabilities = torch.softmax(outputs, dim=1)[0]
                
            scam_prob = probabilities[1].item()  # インデックス 1 が Scam クラス
            is_scam = scam_prob >= self.threshold
            
            return is_scam, scam_prob
            
        except Exception as e:
            print(f"画像判定中にエラーが発生しました: {e}")
            # エラー時は安全のために偽（正常画像）として扱うか、例外を投げる
            # ボットが落ちるのを防ぐために False と確信度 0.0 を返します
            return False, 0.0
