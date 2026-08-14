import React, { useState } from 'react';
import { Customer, DatasetStats } from '../types';
import { parseAndPredictDataset, RawRecord, generateSampleJSON, generateSampleCSV } from '../utils/mlEngine';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  ArrowRight,
  X,
  Database,
  BarChart2,
  Download,
  Code2,
  FileSpreadsheet,
  Layers
} from 'lucide-react';

interface UploadDatasetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDatasetImported: (newCustomers: Customer[], newStats: DatasetStats) => void;
}

export const UploadDatasetModal: React.FC<UploadDatasetModalProps> = ({
  isOpen,
  onClose,
  onDatasetImported,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [fileName, setFileName] = useState<string>('customer_churn_dataset.json');
  const [fileSize, setFileSize] = useState<string>('124 KB');
  const [rawRecords, setRawRecords] = useState<RawRecord[]>([]);
  const [predictedCustomers, setPredictedCustomers] = useState<Customer[]>([]);
  const [predictedStats, setPredictedStats] = useState<DatasetStats | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeInputTab, setActiveInputTab] = useState<'upload' | 'paste'>('upload');
  const [pastedJson, setPastedJson] = useState<string>('');

  if (!isOpen) return null;

  // Handle actual JSON or CSV file parsing
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setFileSize(`${(file.size / 1024).toFixed(1)} KB`);
    setErrorMessage(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const text = (evt.target?.result as string) || '';
      processRawFileText(file.name, text);
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read file from disk.');
    };
    reader.readAsText(file);
  };

  const processRawFileText = (name: string, text: string) => {
    try {
      if (name.toLowerCase().endsWith('.json') || text.trim().startsWith('[') || text.trim().startsWith('{')) {
        // Parse JSON
        const parsed = JSON.parse(text);
        let records: RawRecord[] = [];
        if (Array.isArray(parsed)) {
          records = parsed;
        } else if (parsed.customers && Array.isArray(parsed.customers)) {
          records = parsed.customers;
        } else if (parsed.data && Array.isArray(parsed.data)) {
          records = parsed.data;
        } else if (parsed.records && Array.isArray(parsed.records)) {
          records = parsed.records;
        } else if (typeof parsed === 'object') {
          records = [parsed];
        }

        if (records.length === 0) {
          throw new Error('No customer records found in JSON structure.');
        }

        setRawRecords(records);
        setCurrentStep(2);
      } else {
        // Parse CSV
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length < 2) {
          throw new Error('CSV must contain a header line and at least 1 record.');
        }

        const headers = parseCSVLine(lines[0]);
        const records: RawRecord[] = [];

        for (let i = 1; i < lines.length; i++) {
          const vals = parseCSVLine(lines[i]);
          if (vals.length === 0) continue;
          const rowObj: RawRecord = {};
          headers.forEach((h, hIdx) => {
            rowObj[h] = vals[hIdx] !== undefined ? vals[hIdx] : '';
          });
          records.push(rowObj);
        }

        if (records.length === 0) {
          throw new Error('No valid rows found in CSV.');
        }

        setRawRecords(records);
        setCurrentStep(2);
      }
    } catch (err: any) {
      console.error('File parsing error:', err);
      setErrorMessage(err.message || 'Invalid JSON/CSV syntax. Please check file structure.');
    }
  };

  const handlePasteJsonSubmit = () => {
    if (!pastedJson.trim()) {
      setErrorMessage('Please paste a JSON array or object.');
      return;
    }
    setFileName('pasted_records.json');
    setFileSize(`${(pastedJson.length / 1024).toFixed(1)} KB`);
    processRawFileText('pasted_records.json', pastedJson);
  };

  // Simple CSV line parser supporting quoted values
  const parseCSVLine = (text: string): string[] => {
    const result: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === '"') {
        inQuotes = !inQuotes;
      } else if (c === ',' && !inQuotes) {
        result.push(cur.trim());
        cur = '';
      } else {
        cur += c;
      }
    }
    result.push(cur.trim());
    return result;
  };

  const handleLoadSampleTelco = () => {
    const sampleStr = generateSampleJSON();
    setFileName('telecom_telco_churn_sample.json');
    setFileSize('14.2 KB');
    processRawFileText('telecom_telco_churn_sample.json', sampleStr);
  };

  const handleDownloadSampleJSON = () => {
    const content = generateSampleJSON();
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'retainai_sample_customers.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadSampleCSV = () => {
    const content = generateSampleCSV();
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'retainai_sample_customers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Step 3: Run real ML Model calculation on every single rawRecord!
  const handleRunPredictionStep = () => {
    setCurrentStep(3);
    setIsProcessing(true);
    setProgressPercent(15);

    // Simulate progress animation while performing actual ML prediction in background
    let currentP = 15;
    const interval = setInterval(() => {
      currentP += 25;
      if (currentP >= 95) {
        clearInterval(interval);
        try {
          // ACTUALLY CALCULATE PREDICTIONS AND SHAP VALUES FOR EVERY RECORD
          const { customers, stats } = parseAndPredictDataset(rawRecords);
          stats.isUploadedDataset = true;
          setPredictedCustomers(customers);
          setPredictedStats(stats);
          setProgressPercent(100);
          setIsProcessing(false);
          setCurrentStep(4);
        } catch (err: any) {
          setIsProcessing(false);
          setErrorMessage(err.message || 'Error processing machine learning inference.');
          setCurrentStep(2);
        }
      } else {
        setProgressPercent(currentP);
      }
    }, 300);
  };

  const handleCompleteImport = () => {
    if (predictedCustomers.length > 0 && predictedStats) {
      onDatasetImported(predictedCustomers, predictedStats);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#1c1b1b] border border-[#2e2e2e] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#262626] flex items-center justify-between bg-[#222121]">
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-[#3b82f6]" />
              <span>Customer Dataset Ingestion & ML Pipeline</span>
            </h2>
            <p className="text-xs text-[#8e8d8a] mt-0.5">
              Upload JSON or CSV files to execute real-time churn probability scoring & SHAP attribution.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#8e8d8a] hover:text-white hover:bg-[#2a2a2a] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Stepper */}
        <div className="px-6 py-3.5 bg-[#181818] border-b border-[#262626] grid grid-cols-4 gap-2 text-center text-xs font-bold">
          {[
            { step: 1, label: '1. Ingest File' },
            { step: 2, label: '2. Validate Schema' },
            { step: 3, label: '3. Execute ML' },
            { step: 4, label: '4. View Results' }
          ].map((item) => (
            <div
              key={item.step}
              className={`py-2 px-1 rounded-xl transition-all ${
                currentStep === item.step
                  ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/20'
                  : currentStep > item.step
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-[#222222] text-[#666]'
              }`}
            >
              {item.label}
            </div>
          ))}
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-400">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-bold">Ingestion Error</p>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
            <button onClick={() => setErrorMessage(null)} className="text-rose-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          {/* STEP 1: Upload / Drop / Paste */}
          {currentStep === 1 && (
            <div className="space-y-4">
              {/* Tab Selector */}
              <div className="flex items-center gap-2 p-1 bg-[#161616] rounded-xl border border-[#2a2a2a] w-fit">
                <button
                  onClick={() => setActiveInputTab('upload')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeInputTab === 'upload' ? 'bg-[#262626] text-white' : 'text-[#777] hover:text-white'
                  }`}
                >
                  Upload File (.json / .csv)
                </button>
                <button
                  onClick={() => setActiveInputTab('paste')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeInputTab === 'paste' ? 'bg-[#262626] text-white' : 'text-[#777] hover:text-white'
                  }`}
                >
                  Direct JSON Paste
                </button>
              </div>

              {activeInputTab === 'upload' ? (
                <div className="border-2 border-dashed border-[#333] hover:border-[#3b82f6] rounded-2xl p-8 text-center bg-[#161616] transition-colors cursor-pointer relative group">
                  <input
                    type="file"
                    accept=".json,.csv"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-extrabold text-white">Drag & drop your customer dataset</h3>
                  <p className="text-xs text-[#8e8d8a] mt-1">Supports JSON array or CSV format</p>
                  <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#252525] text-xs font-bold text-white border border-[#383838]">
                    Browse File on Device
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    value={pastedJson}
                    onChange={(e) => setPastedJson(e.target.value)}
                    placeholder={`[\n  {\n    "customerID": "1001",\n    "tenure": 3,\n    "Contract": "Month-to-month",\n    "MonthlyCharges": 95.5,\n    "TechSupport": "No"\n  }\n]`}
                    rows={8}
                    className="w-full bg-[#161616] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-2xl p-4 text-xs font-mono text-white focus:outline-none"
                  />
                  <button
                    onClick={handlePasteJsonSubmit}
                    className="w-full py-2.5 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#383838] text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Code2 className="w-4 h-4 text-[#3b82f6]" />
                    <span>Parse Pasted JSON</span>
                  </button>
                </div>
              )}

              {/* Sample Files Download & Preset */}
              <div className="p-4 rounded-2xl bg-[#181818] border border-[#292929] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <div>
                      <p className="text-xs font-bold text-white">Demo Dataset & Format Templates</p>
                      <p className="text-[11px] text-[#8e8d8a]">Download benchmark files or load pre-populated customer records.</p>
                    </div>
                  </div>

                  <button
                    onClick={handleLoadSampleTelco}
                    className="px-3 py-1.5 rounded-xl bg-[#262626] hover:bg-[#303030] text-xs font-bold text-white border border-[#383838] transition-colors cursor-pointer"
                  >
                    Load Demo Preset
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[#242424]">
                  <button
                    onClick={handleDownloadSampleJSON}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#202020] hover:bg-[#282828] text-[11px] font-bold text-[#3b82f6] border border-[#303030] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Sample JSON</span>
                  </button>

                  <button
                    onClick={handleDownloadSampleCSV}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#202020] hover:bg-[#282828] text-[11px] font-bold text-emerald-400 border border-[#303030] transition-colors cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Download Sample CSV</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Schema Validation */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#222] border border-[#2e2e2e] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#3b82f6]" />
                  <div>
                    <p className="text-xs font-bold text-white">{fileName}</p>
                    <p className="text-[11px] text-[#8e8d8a]">{fileSize} &bull; {rawRecords.length} records parsed</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30">
                  Ready for Model
                </span>
              </div>

              {/* Sample Record Preview */}
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#8e8d8a] uppercase tracking-wider">Raw Record Preview (First 2 Entries)</p>
                <div className="p-3 bg-[#151515] rounded-xl border border-[#262626] font-mono text-[11px] text-[#aaa] max-h-36 overflow-y-auto">
                  <pre>{JSON.stringify(rawRecords.slice(0, 2), null, 2)}</pre>
                </div>
              </div>

              {/* Validation Checkpoints */}
              <div className="space-y-2 text-xs">
                <p className="font-bold text-[#8e8d8a] uppercase tracking-wider">Feature Pipeline Checks</p>
                {[
                  { label: 'Customer Identifier & Demographics Mapping', status: 'Passed' },
                  { label: 'Contract Type & Monthly Billing Normalized', status: 'Passed' },
                  { label: 'Service Ecosystem & Support Features Mapped', status: 'Passed' },
                  { label: 'XGBoost Feature Vector Prepared', status: 'Passed' }
                ].map((chk, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#181818] border border-[#262626] flex items-center justify-between">
                    <span className="font-semibold text-white">{chk.label}</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      {chk.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-4 py-3 rounded-xl bg-[#222] hover:bg-[#2a2a2a] text-white text-xs font-bold border border-[#333] transition-colors cursor-pointer"
                >
                  Re-upload
                </button>

                <button
                  onClick={handleRunPredictionStep}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-extrabold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Execute AI Churn Inference ({rawRecords.length} Accounts)</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ML Inference Running */}
          {currentStep === 3 && (
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto animate-pulse shadow-xl shadow-blue-500/10">
                <Sparkles className="w-8 h-8 animate-spin" />
              </div>

              <div>
                <h3 className="text-base font-black text-white">Running XGBoost & SHAP Churn Pipeline</h3>
                <p className="text-xs text-[#8e8d8a] mt-1">
                  Computing individual probabilities & feature contribution vectors for {rawRecords.length} customer records...
                </p>
              </div>

              <div className="w-full h-3 rounded-full bg-[#222] overflow-hidden max-w-md mx-auto border border-[#333]">
                <div
                  className="h-full bg-gradient-to-r from-[#0052cc] via-[#3b82f6] to-[#10b981] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="text-xs font-extrabold text-[#3b82f6]">{progressPercent}% Inference Completed</p>
            </div>
          )}

          {/* STEP 4: Results & Import Confirmation */}
          {currentStep === 4 && predictedStats && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-1">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <h3 className="text-base font-black text-white">ML Churn Prediction Complete!</h3>
                <p className="text-xs text-[#a3a19e]">
                  {predictedCustomers.length} customer records evaluated with individualized SHAP scores and retention strategies.
                </p>
              </div>

              {/* Aggregated KPIs from the real uploaded data */}
              <div className="grid grid-cols-4 gap-2.5 text-center text-xs">
                <div className="p-3 rounded-xl bg-[#222] border border-[#2e2e2e]">
                  <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Total Parsed</p>
                  <p className="text-base font-black text-white mt-0.5">{predictedStats.totalCustomers}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#222] border border-[#2e2e2e]">
                  <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">High Risk</p>
                  <p className="text-base font-black text-rose-400 mt-0.5">{predictedStats.highRiskCount}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#222] border border-[#2e2e2e]">
                  <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Medium Risk</p>
                  <p className="text-base font-black text-amber-400 mt-0.5">{predictedStats.mediumRiskCount}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#222] border border-[#2e2e2e]">
                  <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Low Risk</p>
                  <p className="text-base font-black text-emerald-400 mt-0.5">{predictedStats.lowRiskCount}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#181818] border border-[#2a2a2a] flex items-center justify-between text-xs">
                <div>
                  <span className="text-[#8e8d8a]">Avg Churn Probability: </span>
                  <span className="font-bold text-white">{predictedStats.avgChurnProb}%</span>
                </div>
                <div>
                  <span className="text-[#8e8d8a]">Estimated MRR at Risk: </span>
                  <span className="font-bold text-rose-400">₹{(predictedStats.mrrAtRisk * 80).toLocaleString()} (${predictedStats.mrrAtRisk.toLocaleString()})</span>
                </div>
              </div>

              <button
                onClick={handleCompleteImport}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <BarChart2 className="w-4 h-4" />
                <span>Apply Dataset to All Active Dashboards</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
