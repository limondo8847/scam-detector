import os
import sys
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8')
import torch
import torch.nn as nn
from torchvision.models import mobilenet_v3_small

def export():
    model_path = "scam_detector.pth"
    output_dir = "web/public/model"
    os.makedirs(output_dir, exist_ok=True)
    onnx_path = os.path.join(output_dir, "scam_detector.onnx")
    
    print(f"Loading weights from {model_path}...")
    model = mobilenet_v3_small()
    in_features = model.classifier[3].in_features
    model.classifier[3] = nn.Linear(in_features, 2)
    
    state_dict = torch.load(model_path, map_location="cpu")
    model.load_state_dict(state_dict)
    model.eval()
    
    dummy_input = torch.randn(1, 3, 224, 224, dtype=torch.float32)
    
    print(f"Exporting to ONNX at {onnx_path}...")
    # opset 13 is widely compatible with ONNX Runtime Web
    torch.onnx.export(
        model,
        dummy_input,
        onnx_path,
        export_params=True,
        opset_version=13,
        do_constant_folding=True,
        input_names=["input"],
        output_names=["output"],
        dynamic_axes={"input": {0: "batch_size"}, "output": {0: "batch_size"}}
    )
    
    file_size_mb = os.path.getsize(onnx_path) / (1024 * 1024)
    print(f"ONNX export successful! File size: {file_size_mb:.2f} MB")

if __name__ == "__main__":
    export()
