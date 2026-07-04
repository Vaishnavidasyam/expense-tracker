import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  Upload, BrainCircuit, CheckCircle2, Zap, Save, FileText, Wallet, Clock, Target 
} from 'lucide-react';
import Tesseract from 'tesseract.js';
import * as pdfjsLib from 'pdfjs-dist';
// @ts-ignore
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min?url';
import { useDropzone } from 'react-dropzone';
import { AIGlassCard } from '../../components/ui/AIGlassCard';
import { formatCurrency } from '../../lib/utils';
import { useExpense } from '../../context/ExpenseContext';
import Button from '../../components/ui/Button';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const ReceiptScanner: React.FC = () => {
  const { addTransaction, addReceipt, receipts, transactions } = useExpense();
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  const convertPdfToImage = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    await page.render({ canvasContext: context!, viewport, canvas }).promise;
    return canvas.toDataURL('image/png');
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setScanning(true);
    setScanResult(null);
    
    try {
      let imageSource: string | File = file;
      if (file.type === 'application/pdf') {
        imageSource = await convertPdfToImage(file);
      }
      
      console.log("Starting Tesseract processing...");
      const worker = await Tesseract.createWorker('eng');
      const { data: { text, confidence } } = await worker.recognize(imageSource);
      
      console.log("Full OCR Output:", text);
      console.log("OCR Confidence:", confidence);

      await worker.terminate();
      
      const lines = text.split('\n').filter(line => line.trim() !== '');
      const merchant = lines[0] || 'Extracted Merchant';
      
      // Improved logic: Search for TOTAL and subtotal components
      let amount = 0;
      const subtotalMatch = text.match(/Subtotal\s*(?:Rs\.?|₹)?\s*([\d,]+\.?\d{2})/i);
      const discountMatch = text.match(/Discount\s*[-]?\s*(?:Rs\.?|₹)?\s*([\d,]+\.?\d{2})/i);
      const gstMatch = text.match(/GST\s*\(.*?\)\s*(?:Rs\.?|₹)?\s*([\d,]+\.?\d{2})/i);
      const totalMatch = text.match(/TOTAL\s*(?:Rs\.?|₹)?\s*([\d,]+\.?\d{2})/im);

      const subtotal = subtotalMatch ? parseFloat(subtotalMatch[1].replace(/,/g, '')) : 0;
      const discount = discountMatch ? parseFloat(discountMatch[1].replace(/,/g, '')) : 0;
      const gst = gstMatch ? parseFloat(gstMatch[1].replace(/,/g, '')) : 0;
      const extractedTotal = totalMatch ? parseFloat(totalMatch[1].replace(/,/g, '')) : 0;

      // Logic: Use subtotal - discount + gst if available, otherwise fallback to extracted total
      if (subtotal > 0) {
        amount = subtotal - discount + gst;
        console.log("Calculated amount from components:", amount);
      } else {
        amount = extractedTotal;
        console.log("Using extracted amount:", amount);
      }

      
      setScanResult({
        merchant,
        amount,
        date: new Date().toISOString(),
        category: "General",
        confidence
      });
    } catch (error) {
      console.error("OCR Failed:", error);
      alert(`OCR Processing Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setScanning(false);
    }
  }, [convertPdfToImage]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: {'image/*': [], 'application/pdf': []} 
  });

  const handleSave = () => {
    if (scanResult) {
      addTransaction({
        description: scanResult.merchant,
        amount: scanResult.amount,
        date: scanResult.date,
        type: 'expense',
        categoryId: '1' // Default category
      });
      addReceipt(scanResult); // Save receipt to history
      setScanResult(null);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Header */}
      <div className="relative rounded-[40px] bg-indigo-600 p-12 text-white overflow-hidden shadow-2xl">
         <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500 to-transparent opacity-50" />
         <div className="relative z-10 flex justify-between items-center">
            <div>
              <h1 className="text-5xl font-black tracking-tight mb-4">Receipt Intelligence Center</h1>
              <p className="text-indigo-100 text-lg max-w-lg">Upload, scan, and analyze receipts (JPG/PDF) instantly using AI-powered OCR to keep your finances organized.</p>
            </div>
            <div className="hidden lg:block">
               <BrainCircuit className="w-24 h-24 text-indigo-200 animate-pulse" />
            </div>
         </div>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Scan Area */}
        <AIGlassCard {...getRootProps()} className="col-span-1 lg:col-span-2 row-span-2 flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-white/30 dark:border-white/10 hover:border-primary transition-all">
          <input {...getInputProps()} />
          <Upload className={`w-16 h-16 mb-4 ${isDragActive ? 'text-primary' : 'text-slate-400'}`} />
          <p className="text-lg font-bold">Drag & Drop or Click to Scan</p>
          <p className="text-xs text-slate-400 mt-2">Max 10MB | PNG, JPG, PDF</p>
        </AIGlassCard>

        {/* AI Processing Status */}
        <AIGlassCard className="col-span-1 lg:col-span-2 flex items-center justify-center">
           {scanning ? (
             <div className='flex items-center gap-4'>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                    <Zap className="w-10 h-10 text-primary" />
                </motion.div>
                <div className='text-lg font-black'>AI is reading your receipt...</div>
             </div>
           ) : scanResult ? (
             <div className='w-full'>
                <div className='flex items-center gap-2 text-emerald-500 mb-4'>
                    <CheckCircle2/> <span className='font-bold'>Scan Complete</span>
                </div>
                <div className='grid grid-cols-2 gap-4 mb-6'>
                    <div className='bg-slate-50 dark:bg-slate-900 p-4 rounded-xl'>
                        <p className='text-xs text-slate-500'>Merchant</p>
                        <p className='font-bold'>{scanResult.merchant}</p>
                    </div>
                    <div className='bg-slate-50 dark:bg-slate-900 p-4 rounded-xl'>
                        <p className='text-xs text-slate-500'>Amount</p>
                        <p className='font-black'>{formatCurrency(scanResult.amount)}</p>
                    </div>
                </div>
                <Button onClick={handleSave} className="w-full" leftIcon={<Save className='w-4 h-4' />}>Save Transaction</Button>
             </div>
           ) : (
               <p className='text-slate-400'>Upload a receipt to begin extraction</p>
           )}
        </AIGlassCard>

        {/* Stats Cards */}
        {[
          { label: 'Receipts Scanned', value: receipts.length, icon: FileText },
          { label: 'Avg Receipt Value', value: formatCurrency(transactions.reduce((a,b)=>a+b.amount,0)/transactions.length || 0), icon: Wallet },
          { label: 'Accuracy', value: '98.7%', icon: Target, color: 'primary' },
          { label: 'Time Saved', value: '14h', icon: Clock, color: 'emerald' }
        ].map((card, i) => (
            <AIGlassCard key={i}>
                <div className='flex items-center gap-3 mb-4'>
                    <card.icon className='w-5 h-5 text-indigo-500' />
                    <span className='text-xs font-bold uppercase text-slate-400'>{card.label}</span>
                </div>
                <p className='text-2xl font-black'>{card.value}</p>
            </AIGlassCard>
        ))}

        {/* Recent Scanned Receipts */}
        <AIGlassCard className="col-span-1 lg:col-span-4">
            <h3 className="text-xl font-black mb-6">Recent Scanned Receipts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {receipts.map((r: any) => (
                    <div key={r.id} className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-border flex justify-between items-center">
                        <div>
                            <p className="font-bold">{r.merchant}</p>
                            <p className="text-xs text-slate-500">{new Date(r.date).toLocaleDateString()}</p>
                        </div>
                        <p className="font-black text-primary">{formatCurrency(r.amount)}</p>
                    </div>
                ))}
            </div>
        </AIGlassCard>
      </div>
    </div>
  );
};

export default ReceiptScanner;
