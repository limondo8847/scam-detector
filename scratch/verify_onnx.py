import onnxruntime as ort
import numpy as np
from PIL import Image
from detector import ScamDetector

def verify():
    # 1. PyTorch による推論
    detector = ScamDetector()
    is_scam_pt_scam, prob_pt_scam = detector.predict("web/public/examples/scam_1.jpg")
    is_scam_pt_norm, prob_pt_norm = detector.predict("web/public/examples/normal_1.jpg")
    
    print(f"[PyTorch] scam_1.jpg: is_scam={is_scam_pt_scam}, prob={prob_pt_scam:.4f}")
    print(f"[PyTorch] normal_1.jpg: is_scam={is_scam_pt_norm}, prob={prob_pt_norm:.4f}")
    
    # 2. ONNX による推論
    session = ort.InferenceSession("web/public/model/scam_detector.onnx")
    
    def onnx_predict(img_path):
        img = Image.open(img_path).convert("RGB").resize((224, 224))
        arr = np.array(img).astype(np.float32) / 255.0  # (224, 224, 3)
        mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
        std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
        arr = (arr - mean) / std
        arr = np.transpose(arr, (2, 0, 1))  # (3, 224, 224)
        tensor = np.expand_dims(arr, axis=0)  # (1, 3, 224, 224)
        
        outputs = session.run(["output"], {"input": tensor})
        logits = outputs[0][0]
        # Softmax
        exp = np.exp(logits - np.max(logits))
        probs = exp / np.sum(exp)
        scam_p = float(probs[1])
        return scam_p >= 0.85, scam_p
        
    is_scam_onnx_scam, prob_onnx_scam = onnx_predict("web/public/examples/scam_1.jpg")
    is_scam_onnx_norm, prob_onnx_norm = onnx_predict("web/public/examples/normal_1.jpg")
    
    print(f"[ONNX]    scam_1.jpg: is_scam={is_scam_onnx_scam}, prob={prob_onnx_scam:.4f}")
    print(f"[ONNX]    normal_1.jpg: is_scam={is_scam_onnx_norm}, prob={prob_onnx_norm:.4f}")
    
    assert abs(prob_pt_scam - prob_onnx_scam) < 1e-4, "Scam probability mismatch!"
    assert abs(prob_pt_norm - prob_onnx_norm) < 1e-4, "Normal probability mismatch!"
    print("VERIFICATION SUCCESSFUL: ONNX and PyTorch outputs match perfectly!")

if __name__ == "__main__":
    verify()
