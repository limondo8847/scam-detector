import os
import glob
from detector import ScamDetector

def run_test():
    print("=== 画像詐欺検知テスト開始 ===")
    
    # 检测器初期化（モデルがなければ自動で学習が走ります）
    detector = ScamDetector(model_path="scam_detector.pth", threshold=0.80)
    
    print("\n--- 詐欺画像のテスト ---")
    # 既存の詐欺画像フォルダからいくつかの画像を選択
    scam_folders = glob.glob("images/[1-9]") + glob.glob("images/[1-2][0-9]")
    scam_test_images = []
    
    for folder in scam_folders[:5]:  # 最初の5個のフォルダ
        jpgs = glob.glob(os.path.join(folder, "*.jpg"))
        if jpgs:
            scam_test_images.append(jpgs[0])
            
    for path in scam_test_images:
        is_scam, confidence = detector.predict(path)
        print(f"画像: {path:30} | 判定: {'詐欺 (SCAM)' if is_scam else '正常 (NORMAL)':14} | 確信度: {confidence:.4f}")
        
    print("\n--- 正常画像のテスト ---")
    # images/normal フォルダから画像を選択
    normal_images = glob.glob("images/normal/*.jpg")
    
    for path in normal_images[:5]:  # 最初の5枚
        is_scam, confidence = detector.predict(path)
        print(f"画像: {path:30} | 判定: {'詐欺 (SCAM)' if is_scam else '正常 (NORMAL)':14} | 確信度: {confidence:.4f}")
        
    print("=== テスト終了 ===")

if __name__ == "__main__":
    run_test()
