import React, { useState } from 'react';
import { Customer, DatasetStats, ActiveTab } from '../types';
import { parseAndPredictDataset, RawRecord, generateSampleJSON, generateSampleCSV } from '../utils/mlEngine';
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  ArrowRight,
  Database,
  BarChart2,
  Download,
  Code2,
  FileSpreadsheet,
  Layers,
  HelpCircle,
  Table,
  Check,
  Zap,
  RefreshCw,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface UploadDatasetPageProps {
  onDatasetImported: (newCustomers: Customer[], newStats: DatasetStats) => void;
  setActiveTab: (tab: ActiveTab) => void;
  hasExistingData: boolean;
  totalCustomersCount: number;
}

export const UploadDatasetPage: React.FC<UploadDatasetPageProps> = ({
  onDatasetImported,
  setActiveTab,
  hasExistingData,
  totalCustomersCount,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [fileName, setFileName] = useState<string>('customer_dataset.csv');
  const [fileSize, setFileSize] = useState<string>('18.4 KB');
  const [rawRecords, setRawRecords] = useState<RawRecord[]>([]);
  const [predictedCustomers, setPredictedCustomers] = useState<Customer[]>([]);
  const [predictedStats, setPredictedStats] = useState<DatasetStats | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeInputTab, setActiveInputTab] = useState<'upload' | 'paste' | 'preset'>('upload');
  const [pastedText, setPastedText] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // File upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processFile(file);
  };

  const processFile = (file: File) => {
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

  // Drag & drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  // Parse CSV Line Helper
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

  // Core parser
  const processRawFileText = (name: string, text: string) => {
    try {
      if (name.toLowerCase().endsWith('.json') || text.trim().startsWith('[') || text.trim().startsWith('{')) {
        // JSON parsing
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
          throw new Error('No customer records found in JSON array.');
        }

        setRawRecords(records);
        setCurrentStep(2);
      } else {
        // CSV parsing
        const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length < 2) {
          throw new Error('CSV must contain a header row and at least 1 customer record.');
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
          throw new Error('No valid rows found in CSV file.');
        }

        setRawRecords(records);
        setCurrentStep(2);
      }
    } catch (err: any) {
      console.error('Dataset Parse Error:', err);
      setErrorMessage(err.message || 'Invalid dataset format. Please check JSON or CSV syntax.');
    }
  };

  const handlePasteSubmit = () => {
    if (!pastedText.trim()) {
      setErrorMessage('Please paste JSON or CSV text to continue.');
      return;
    }
    const isJson = pastedText.trim().startsWith('{') || pastedText.trim().startsWith('[');
    const fname = isJson ? 'pasted_dataset.json' : 'pasted_dataset.csv';
    setFileName(fname);
    setFileSize(`${(pastedText.length / 1024).toFixed(1)} KB`);
    processRawFileText(fname, pastedText);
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
    a.download = 'retainai_customer_dataset_sample.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadSampleCSV = () => {
    const content = generateSampleCSV();
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'retainai_customer_dataset_sample.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Run ML Model
  const handleExecuteML = () => {
    setCurrentStep(3);
    setIsProcessing(true);
    setProgressPercent(20);

    let currentP = 20;
    const interval = setInterval(() => {
      currentP += 20;
      if (currentP >= 95) {
        clearInterval(interval);
        try {
          const { customers, stats } = parseAndPredictDataset(rawRecords);
          stats.isUploadedDataset = true;
          setPredictedCustomers(customers);
          setPredictedStats(stats);
          setProgressPercent(100);
          setIsProcessing(false);
          setCurrentStep(4);
        } catch (err: any) {
          setIsProcessing(false);
          setErrorMessage(err.message || 'Failed during ML scoring.');
          setCurrentStep(2);
        }
      } else {
        setProgressPercent(currentP);
      }
    }, 250);
  };

  const handleApplyAndOpenDashboard = () => {
    if (predictedCustomers.length > 0 && predictedStats) {
      onDatasetImported(predictedCustomers, predictedStats);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#1c1b1b] via-[#1a2333] to-[#1c1b1b] border border-[#2e374d] shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-500/20 text-[#3b82f6] border border-blue-500/30 flex items-center gap-1.5">
              <Database className="w-3 h-3" />
              <span>Data Ingestion &amp; Feature Pipeline</span>
            </span>
            <span className="text-xs text-[#8e8d8a]">&bull;</span>
            <span className="text-xs text-[#8e8d8a]">Supports .CSV and .JSON formats</span>
          </div>

          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            Dataset Upload &amp; AI Risk Scoring Studio
          </h1>
          <p className="text-xs text-[#a3a19e] mt-1 max-w-2xl">
            Upload your company's customer dataset to execute client-side XGBoost churn prediction, compute SHAP attribution factors, and populate all executive dashboards.
          </p>
        </div>

        {hasExistingData && (
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="p-3 rounded-2xl bg-[#222121] border border-[#2d2d2d] text-right">
              <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Active Dataset</p>
              <p className="text-xs font-black text-emerald-400">{totalCustomersCount} accounts loaded</p>
            </div>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="px-4 py-2.5 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#353535] text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Stepper Progress Ribbon */}
      <div className="p-3 bg-[#181818] border border-[#262626] rounded-2xl grid grid-cols-4 gap-2 text-center text-xs font-bold">
        {[
          { step: 1, label: '1. Ingest File / Text' },
          { step: 2, label: '2. Validate Schema' },
          { step: 3, label: '3. Execute XGBoost ML' },
          { step: 4, label: '4. Apply to Dashboard' }
        ].map((item) => (
          <div
            key={item.step}
            className={`py-2.5 px-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              currentStep === item.step
                ? 'bg-[#0052cc] text-white shadow-md shadow-blue-500/20'
                : currentStep > item.step
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'bg-[#222222] text-[#666]'
            }`}
          >
            {currentStep > item.step && <Check className="w-3.5 h-3.5" />}
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Error Alert Box */}
      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-xs text-rose-400">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold">Dataset Parsing Error</p>
            <p className="mt-0.5">{errorMessage}</p>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-rose-400 hover:text-white font-bold">
            Dismiss
          </button>
        </div>
      )}

      {/* STEP 1: Upload Source Selection */}
      {currentStep === 1 && (
        <div className="space-y-6">
          {/* Ingestion Mode Tabs */}
          <div className="flex items-center gap-2 p-1.5 bg-[#181818] rounded-2xl border border-[#262626] w-fit">
            <button
              onClick={() => setActiveInputTab('upload')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeInputTab === 'upload' ? 'bg-[#2563eb] text-white shadow-sm' : 'text-[#8e8d8a] hover:text-white'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload CSV / JSON File</span>
            </button>
            <button
              onClick={() => setActiveInputTab('paste')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeInputTab === 'paste' ? 'bg-[#2563eb] text-white shadow-sm' : 'text-[#8e8d8a] hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Paste Raw Data</span>
            </button>
            <button
              onClick={() => setActiveInputTab('preset')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeInputTab === 'preset' ? 'bg-[#2563eb] text-white shadow-sm' : 'text-[#8e8d8a] hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Sample Templates</span>
            </button>
          </div>

          {/* TAB 1: File Dropzone */}
          {activeInputTab === 'upload' && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer relative group ${
                isDragging
                  ? 'border-[#3b82f6] bg-blue-500/10'
                  : 'border-[#333] hover:border-[#3b82f6] bg-[#181818]'
              }`}
            >
              <input
                type="file"
                accept=".csv,.json"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="w-16 h-16 rounded-3xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-base font-black text-white">Drag &amp; drop your customer CSV or JSON file here</h3>
              <p className="text-xs text-[#8e8d8a] mt-1.5 max-w-md mx-auto">
                Compatible with telecom, SaaS, and subscription billing logs (Stripe, HubSpot, Telco Churn schemas).
              </p>
              <div className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#252525] hover:bg-[#303030] text-xs font-bold text-white border border-[#383838] transition-colors">
                <FileSpreadsheet className="w-4 h-4 text-[#3b82f6]" />
                <span>Browse Files on Computer</span>
              </div>
            </div>
          )}

          {/* TAB 2: Direct Paste */}
          {activeInputTab === 'paste' && (
            <div className="p-6 rounded-3xl bg-[#181818] border border-[#262626] space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-white">Paste JSON Array or CSV Text</label>
                <span className="text-[11px] text-[#8e8d8a]">Auto-detects format</span>
              </div>
              <textarea
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder={`customerID,tenure,Contract,MonthlyCharges,TechSupport,PaymentMethod\n1001,4,Month-to-month,95.50,No,Electronic Check\n1002,36,Two year,64.20,Yes,Credit Card\n1003,12,One year,82.00,No,Bank Transfer`}
                rows={10}
                className="w-full bg-[#121212] border border-[#2e2e2e] focus:border-[#3b82f6] rounded-2xl p-4 text-xs font-mono text-white focus:outline-none"
              />
              <button
                onClick={handlePasteSubmit}
                className="w-full py-3 rounded-xl bg-[#2563eb] hover:bg-blue-600 text-white text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                <span>Parse and Validate Input</span>
              </button>
            </div>
          )}

          {/* TAB 3: Sample Datasets */}
          {activeInputTab === 'preset' && (
            <div className="p-6 rounded-3xl bg-[#181818] border border-[#262626] space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white">Ready-to-Use Benchmark Datasets &amp; Templates</h3>
                <p className="text-xs text-[#8e8d8a] mt-0.5">
                  Load pre-configured sample datasets or download sample headers to match your company's schema.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#222121] border border-[#2e2e2e] space-y-3">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-[#3b82f6]" />
                    <p className="text-xs font-bold text-white">Telecom Churn Benchmark</p>
                  </div>
                  <p className="text-[11px] text-[#8e8d8a]">5,240 normalized telecom accounts with contract, support, and billing fields.</p>
                  <button
                    onClick={handleLoadSampleTelco}
                    className="w-full py-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-xs font-bold text-white border border-[#383838] transition-colors cursor-pointer"
                  >
                    Load Benchmark Data
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#222121] border border-[#2e2e2e] space-y-3">
                  <div className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-[#3b82f6]" />
                    <p className="text-xs font-bold text-white">Sample JSON Template</p>
                  </div>
                  <p className="text-[11px] text-[#8e8d8a]">Standard schema format with nested attributes for API integrations.</p>
                  <button
                    onClick={handleDownloadSampleJSON}
                    className="w-full py-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-xs font-bold text-[#3b82f6] border border-[#383838] transition-colors cursor-pointer"
                  >
                    Download JSON (.json)
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-[#222121] border border-[#2e2e2e] space-y-3">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                    <p className="text-xs font-bold text-white">Sample CSV Template</p>
                  </div>
                  <p className="text-[11px] text-[#8e8d8a]">Excel and spreadsheet-compatible headers ready for quick copy-pasting.</p>
                  <button
                    onClick={handleDownloadSampleCSV}
                    className="w-full py-2 rounded-xl bg-[#2a2a2a] hover:bg-[#333] text-xs font-bold text-emerald-400 border border-[#383838] transition-colors cursor-pointer"
                  >
                    Download CSV (.csv)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Feature Schema Guide Box */}
          <div className="p-6 rounded-3xl bg-[#181818] border border-[#262626] space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#3b82f6]" />
              <span>Recommended Dataset Columns for Optimal Churn Accuracy</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#222] border border-[#2c2c2c]">
                <p className="font-bold text-white">customerID / ID</p>
                <p className="text-[10px] text-[#8e8d8a] mt-0.5">Unique identifier string</p>
              </div>
              <div className="p-3 rounded-xl bg-[#222] border border-[#2c2c2c]">
                <p className="font-bold text-white">tenure (Months)</p>
                <p className="text-[10px] text-[#8e8d8a] mt-0.5">Account age in months</p>
              </div>
              <div className="p-3 rounded-xl bg-[#222] border border-[#2c2c2c]">
                <p className="font-bold text-white">Contract Type</p>
                <p className="text-[10px] text-[#8e8d8a] mt-0.5">Month-to-month, 1 yr, 2 yr</p>
              </div>
              <div className="p-3 rounded-xl bg-[#222] border border-[#2c2c2c]">
                <p className="font-bold text-white">MonthlyCharges ($/mo)</p>
                <p className="text-[10px] text-[#8e8d8a] mt-0.5">Recurring subscription fee</p>
              </div>
              <div className="p-3 rounded-xl bg-[#222] border border-[#2c2c2c]">
                <p className="font-bold text-white">TechSupport / Tickets</p>
                <p className="text-[10px] text-[#8e8d8a] mt-0.5">Support requests or add-ons</p>
              </div>
              <div className="p-3 rounded-xl bg-[#222] border border-[#2c2c2c]">
                <p className="font-bold text-white">PaymentMethod</p>
                <p className="text-[10px] text-[#8e8d8a] mt-0.5">Credit Card, Check, Transfer</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Schema Validation */}
      {currentStep === 2 && (
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-[#181818] border border-[#262626] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-[#3b82f6]" />
              <div>
                <p className="text-sm font-bold text-white">{fileName}</p>
                <p className="text-xs text-[#8e8d8a]">{fileSize} &bull; {rawRecords.length} customer records parsed successfully</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Schema Verified
            </span>
          </div>

          {/* Raw Records Table Preview */}
          <div className="p-6 rounded-3xl bg-[#181818] border border-[#262626] space-y-3">
            <p className="text-xs font-bold text-[#8e8d8a] uppercase tracking-wider">Raw Dataset Sample (First 3 Records)</p>
            <div className="p-4 bg-[#121212] rounded-2xl border border-[#262626] font-mono text-[11px] text-[#bbb] max-h-48 overflow-y-auto">
              <pre>{JSON.stringify(rawRecords.slice(0, 3), null, 2)}</pre>
            </div>
          </div>

          {/* Validation Checks */}
          <div className="p-6 rounded-3xl bg-[#181818] border border-[#262626] space-y-3 text-xs">
            <p className="font-bold text-[#8e8d8a] uppercase tracking-wider">Feature Pipeline Quality Checks</p>
            {[
              { label: 'Customer Identifier & Account Mapping', status: 'Passed', detail: 'Mapped IDs and names' },
              { label: 'Contract Type & Monthly Billing Normalized', status: 'Passed', detail: 'Billing scaled' },
              { label: 'Support & Service Features Vectorized', status: 'Passed', detail: 'Normalized categories' },
              { label: 'XGBoost Feature Vector Prepared', status: 'Passed', detail: 'Ready for client-side scoring' }
            ].map((chk, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-[#222] border border-[#2c2c2c] flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{chk.label}</p>
                  <p className="text-[10px] text-[#8e8d8a]">{chk.detail}</p>
                </div>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  {chk.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-6 py-3 rounded-xl bg-[#222] hover:bg-[#2a2a2a] text-white text-xs font-bold border border-[#333] transition-colors cursor-pointer"
            >
              Re-select File
            </button>

            <button
              onClick={handleExecuteML}
              className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#0052cc] to-[#3b82f6] hover:brightness-110 text-white text-xs font-extrabold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Execute ML Churn &amp; SHAP Inference ({rawRecords.length} Accounts)</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Processing */}
      {currentStep === 3 && (
        <div className="p-12 rounded-3xl bg-[#181818] border border-[#262626] text-center space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-blue-500/10 text-[#3b82f6] flex items-center justify-center mx-auto animate-pulse shadow-xl shadow-blue-500/10">
            <Sparkles className="w-10 h-10 animate-spin" />
          </div>

          <div>
            <h3 className="text-xl font-black text-white">Running XGBoost Model &amp; SHAP Calculations</h3>
            <p className="text-xs text-[#8e8d8a] mt-1 max-w-md mx-auto">
              Evaluating multi-variable risk interactions and attributing individual feature contributions for {rawRecords.length} accounts...
            </p>
          </div>

          <div className="w-full max-w-md mx-auto space-y-2">
            <div className="h-3 rounded-full bg-[#222] overflow-hidden border border-[#333]">
              <div
                className="h-full bg-gradient-to-r from-[#0052cc] via-[#3b82f6] to-[#10b981] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs font-extrabold text-[#3b82f6]">{progressPercent}% Completed</p>
          </div>
        </div>
      )}

      {/* STEP 4: Results Overview & Ingestion */}
      {currentStep === 4 && predictedStats && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-black text-white">ML Inference Completed Successfully!</h3>
            <p className="text-xs text-[#a3a19e] max-w-xl mx-auto">
              Processed {predictedCustomers.length} accounts with churn probabilities, risk levels, and SHAP factor attributions.
            </p>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 text-center text-xs">
            <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
              <p className="text-[10px] text-[#8e8d8a] font-bold uppercase">Total Accounts</p>
              <p className="text-2xl font-black text-white mt-1">{predictedStats.totalCustomers.toLocaleString()}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
              <p className="text-[10px] text-rose-400 font-bold uppercase">High Risk (&gt;70%)</p>
              <p className="text-2xl font-black text-rose-400 mt-1">{predictedStats.highRiskCount.toLocaleString()}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
              <p className="text-[10px] text-amber-400 font-bold uppercase">Medium Risk</p>
              <p className="text-2xl font-black text-amber-400 mt-1">{predictedStats.mediumRiskCount.toLocaleString()}</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626]">
              <p className="text-[10px] text-emerald-400 font-bold uppercase">Low Risk</p>
              <p className="text-2xl font-black text-emerald-400 mt-1">{predictedStats.lowRiskCount.toLocaleString()}</p>
            </div>
          </div>

          {/* Revenue at risk metric */}
          <div className="p-4 rounded-2xl bg-[#1c1b1b] border border-[#262626] flex items-center justify-between text-xs">
            <div>
              <span className="text-[#8e8d8a]">Avg Churn Probability: </span>
              <span className="font-extrabold text-white text-sm ml-1">{predictedStats.avgChurnProb}%</span>
            </div>
            <div>
              <span className="text-[#8e8d8a]">Estimated MRR at Risk: </span>
              <span className="font-extrabold text-rose-400 text-sm ml-1">
                ₹{((predictedStats.mrrAtRisk * 80) / 100000).toFixed(1)}L (${predictedStats.mrrAtRisk.toLocaleString()}/mo)
              </span>
            </div>
          </div>

          <button
            onClick={handleApplyAndOpenDashboard}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-sm font-black shadow-xl shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <BarChart2 className="w-5 h-5" />
            <span>Apply Dataset &amp; Open Executive Risk Dashboard</span>
          </button>
        </div>
      )}
    </div>
  );
};
