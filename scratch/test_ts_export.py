import os
import torch
import torch.nn as nn
from torchvision.models import mobilenet_v3_small

def test():
    model = mobilenet_v3_small()
    in_features = model.classifier[3].in_features
    model.classifier[3] = nn.Linear(in_features, 2)
    state_dict = torch.load("scam_detector.pth", map_location="cpu")
    model.load_state_dict(state_dict)
    model.eval()

    dummy_input = torch.randn(1, 3, 224, 224)
    output_path = "web/public/model/scam_detector.onnx"
    os.makedirs("web/public/model", exist_ok=True)

    print("Attempting TorchScript-based export...")
    # dynamo=False forces the legacy TorchScript exporter which does not require onnxscript
    torch.onnx.export(
        model,
        dummy_input,
        output_path,
        export_params=True,
        opset_version=13,
        input_names=["input"],
        output_names=["output"],
        dynamic_axes={"input": {0: "batch_size"}, "output": {0: "batch_size"}},
        dynamo=False
    )
    print("Export done! Size:", os.path.getsize(output_path))

if __name__ == "__main__":
    test()
