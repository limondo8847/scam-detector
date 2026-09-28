import { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  UploadCloud,
  Image as ImageIcon,
  Clock,
  Cpu,
  Lock,
  ArrowLeft,
  RotateCcw,
  AlertTriangle,
  Info,
  CheckCircle2,
} from 'lucide-react';

export default function Demo({ t, onBack }) {
  const [modelLoaded, setModelLoaded] = useState(false);
  const [modelLoading, setModelLoading] = useState(true);
  const [modelError, setModelError] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const sessionRef = useRef(null);
  const fileInputRef = useRef(null);

  // サンプル画像定義
  const samples = [
    { id: 'scam_1', title: t.demo.sampleScam1, src: '/examples/scam_1.jpg', expected: 'scam' },
    { id: 'scam_2', title: t.demo.sampleScam2, src: '/examples/scam_2.jpg', expected: 'scam' },
    { id: 'normal_1', title: t.demo.sampleNormal1, src: '/examples/normal_1.jpg', expected: 'normal' },
    { id: 'normal_2', title: t.demo.sampleNormal2, src: '/examples/normal_2.jpg', expected: 'normal' },
  ];

  // ONNX Runtime Web セッションの初期化
  useEffect(() => {
    let isMounted = true;

    async function initModel() {
      try {
        if (!window.ort) {
          throw new Error('ONNX Runtime Web が読み込まれていません。');
        }

        // WASMプロバイダーでセッション作成
        const session = await window.ort.InferenceSession.create('/model/scam_detector.onnx', {
          executionProviders: ['wasm'],
          graphOptimizationLevel: 'all',
        });

        if (isMounted) {
          sessionRef.current = session;
          setModelLoaded(true);
          setModelLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setModelError(err.message || 'モデルの読み込みに失敗しました。');
          setModelLoading(false);
        }
      }
    }

    initModel();

    return () => {
      isMounted = false;
    };
  }, []);

  // 画像の前処理と推論
  const runInference = async (imageSrc) => {
    if (!sessionRef.current) return;

    setAnalyzing(true);
    setResult(null);

    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = imageSrc;
      });

      // Canvas による 224x224 リサイズと RGB ピクセル抽出
      const canvas = document.createElement('canvas');
      canvas.width = 224;
      canvas.height = 224;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, 224, 224);
      const imgData = ctx.getImageData(0, 0, 224, 224);
      const data = imgData.data;

      // ImageNet 標準正規化
      const floatData = new Float32Array(1 * 3 * 224 * 224);
      const mean = [0.485, 0.456, 0.406];
      const std = [0.229, 0.224, 0.225];

      for (let i = 0; i < 224 * 224; i++) {
        const r = data[i * 4] / 255.0;
        const g = data[i * 4 + 1] / 255.0;
        const b = data[i * 4 + 2] / 255.0;

        floatData[0 * 224 * 224 + i] = (r - mean[0]) / std[0];
        floatData[1 * 224 * 224 + i] = (g - mean[1]) / std[1];
        floatData[2 * 224 * 224 + i] = (b - mean[2]) / std[2];
      }

      const tensor = new window.ort.Tensor('float32', floatData, [1, 3, 224, 224]);

      // 推論実行と所要時間計測
      const startTime = performance.now();
      const outputMap = await sessionRef.current.run({ input: tensor });
      const inferenceTime = Math.round(performance.now() - startTime);

      const logits = outputMap.output.data;

      // Softmax 確率計算
      const maxLogit = Math.max(logits[0], logits[1]);
      const exp0 = Math.exp(logits[0] - maxLogit);
      const exp1 = Math.exp(logits[1] - maxLogit);
      const sumExp = exp0 + exp1;
      const normalProb = exp0 / sumExp;
      const scamProb = exp1 / sumExp;

      // 閾値 0.85 による判定
      const isScam = scamProb >= 0.85;

      setResult({
        isScam,
        scamProb: Math.round(scamProb * 1000) / 10,
        normalProb: Math.round(normalProb * 1000) / 10,
        inferenceTime,
      });
    } catch (err) {
      console.error('推論エラー:', err);
    } finally {
      setAnalyzing(false);
    }
  };

  // ファイル選択ハンドラー
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file) => {
    if (!file.type.startsWith('image/')) {
      alert('画像ファイルを選択してください。');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target.result;
      setSelectedImage(src);
      runInference(src);
    };
    reader.readAsDataURL(file);
  };

  // ドラッグ＆ドロップ
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleSampleClick = (sample) => {
    setSelectedImage(sample.src);
    runInference(sample.src);
  };

  const handleReset = () => {
    setSelectedImage(null);
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* 戻るナビゲーション */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.demo.backToHome}
        </button>
      </div>

      {/* ページヘッダー */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold mb-3 border border-blue-200 dark:border-blue-800">
          <Cpu className="w-3.5 h-3.5" />
          {t.demo.tag}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-4">
          {t.demo.title}
        </h1>
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          {t.demo.subtitle}
        </p>
      </div>

      {/* モデルロード状態メッセージ */}
      {modelLoading && (
        <div className="mb-8 p-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 flex items-center justify-center gap-3 text-blue-700 dark:text-blue-300">
          <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium">{t.demo.loadingModel}</span>
        </div>
      )}

      {modelError && (
        <div className="mb-8 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 flex items-center gap-3 text-red-700 dark:text-red-300">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">{modelError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* 左カラム: 入力ゾーン & サンプル画像 */}
        <div className="lg:col-span-6 space-y-6">
          {/* ドロップゾーン */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
              dragActive
                ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 scale-[1.01]'
                : 'border-gray-300 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-gray-800'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp, image/gif"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-50 dark:bg-gray-700 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <UploadCloud className="w-7 h-7" />
            </div>
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
              {t.demo.dropzoneTitle}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {t.demo.dropzoneSubtitle}
            </p>
          </div>

          {/* サンプル画像クイックテスト */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              {t.demo.sampleTitle}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {samples.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSampleClick(sample)}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all text-left group"
                >
                  <img
                    src={sample.src}
                    alt={sample.title}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {sample.title}
                    </p>
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                        sample.expected === 'scam'
                          ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400'
                          : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {sample.expected === 'scam' ? 'SCAM' : 'SAFE'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 右カラム: プレビュー & 推論結果 */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm min-h-[420px] flex flex-col">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                {t.demo.resultTitle}
              </h3>
              {selectedImage && (
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.demo.retest}
                </button>
              )}
            </div>

            {/* 未選択状態 */}
            {!selectedImage && !analyzing && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-gray-400 dark:text-gray-500">
                <ImageIcon className="w-12 h-12 mb-3 stroke-[1.5]" />
                <p className="text-sm">画像を選択すると判定が自動で開始されます</p>
              </div>
            )}

            {/* 解析中ローディング */}
            {analyzing && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t.demo.analyzing}
                </p>
              </div>
            )}

            {/* 結果表示 */}
            {selectedImage && !analyzing && result && (
              <div className="space-y-6 flex-1 flex flex-col">
                {/* プレビュー画像 & 判定バッジ */}
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <div className="relative w-36 h-36 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 flex-shrink-0 bg-gray-100 dark:bg-gray-900">
                    <img
                      src={selectedImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold mb-2 shadow-sm ${
                      result.isScam
                        ? 'bg-red-600 text-white'
                        : 'bg-emerald-600 text-white'
                    }">
                      {result.isScam ? (
                        <ShieldAlert className="w-4 h-4" />
                      ) : (
                        <ShieldCheck className="w-4 h-4" />
                      )}
                      {result.isScam ? t.demo.statusScam : t.demo.statusSafe}
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                      {result.isScam ? t.demo.scamDesc : t.demo.safeDesc}
                    </p>

                    <div className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/60 px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t.demo.inferenceTime}: <strong>{result.inferenceTime} ms</strong></span>
                    </div>
                  </div>
                </div>

                {/* スコアバー */}
                <div className="space-y-4 pt-2 border-t border-gray-100 dark:border-gray-700/60">
                  {/* 詐欺スコア */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                        {t.demo.scamScore}
                      </span>
                      <span className={`font-mono ${result.isScam ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'}`}>
                        {result.scamProb.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden relative">
                      <div
                        className={`h-full transition-all duration-500 rounded-full ${
                          result.isScam ? 'bg-red-600' : 'bg-red-400/60'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(0, result.scamProb))}%` }}
                      />
                      {/* 85%閾値マーカー */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-gray-900 dark:bg-white z-10 opacity-70"
                        style={{ left: '85%' }}
                        title="閾値 85%"
                      />
                    </div>
                  </div>

                  {/* 安全スコア */}
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1.5">
                      <span className="text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        {t.demo.safeScore}
                      </span>
                      <span className={`font-mono ${!result.isScam ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400'}`}>
                        {result.normalProb.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
                        style={{ width: `${Math.min(100, Math.max(0, result.normalProb))}%` }}
                      />
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Info className="w-3 h-3 flex-shrink-0" />
                    {t.demo.thresholdInfo}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 下部: モデル仕様・プライバシーカード */}
      <div className="mt-12 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          {t.demo.modelSpecs}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800">
            <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1">
              {t.demo.specArch}
            </p>
            <p className="text-xs font-semibold text-gray-900 dark:text-white">
              {t.demo.specArchVal}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800">
            <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1">
              {t.demo.specInput}
            </p>
            <p className="text-xs font-semibold text-gray-900 dark:text-white">
              {t.demo.specInputVal}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800">
            <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1">
              {t.demo.specEngine}
            </p>
            <p className="text-xs font-semibold text-gray-900 dark:text-white">
              {t.demo.specEngineVal}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-800">
            <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-1 flex items-center gap-1">
              <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              {t.demo.specPrivacy}
            </p>
            <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              {t.demo.specPrivacyVal}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
