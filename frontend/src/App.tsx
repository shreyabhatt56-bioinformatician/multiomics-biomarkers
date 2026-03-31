import React, { useState, useEffect } from 'react';

function App() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<any>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [omicsType, setOmicsType] = useState('genomic');
  const [reportUrl, setReportUrl] = useState('');

  const steps = [
    { id: 1, name: 'Data Acquisition' },
    { id: 2, name: 'QC & Stats' },
    { id: 3, name: 'Differential Expression' },
    { id: 4, name: 'PPI Network' },
    { id: 5, name: 'Drug Targets' }
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('http://localhost:8001/api/v1/analysis/upload', {
        method: 'POST', body: formData,
      });
      if (!response.ok) throw new Error('Upload failed');
      const result = await response.json();
      setData(result);
      setStep(2);
    } catch (e) { alert('Upload failed. Please ensure backend is on port 8001.'); }
    finally { setLoading(false); }
  };

  const runAnalysis = async (endpoint: string) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8001/api/v1/analysis/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: data.preview, omics_type: omicsType }),
      });
      const result = await response.json();
      setAnalysisResult(result);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const generateReport = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8001/api/v1/analysis/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: data.preview, omics_type: omicsType }),
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setReportUrl(url);
    } catch (e) { alert('Report failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">BIOMARKER STUDIO</div>
        <nav>
          {steps.map((s) => (
            <div key={s.id} className={'nav-item ' + (step === s.id ? 'active' : '')} onClick={() => setStep(s.id)}>
              {s.name}
            </div>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="animate-fade-in" style={{ marginBottom: '3rem' }}>
          <h1>Scientific <span style={{ color: 'var(--accent-cyan)' }}>Multi-Omics</span> Engine</h1>
          <p>Advanced Discovery Pipeline with Literature-Backed Reports</p>
        </header>

        <section className="stepper">
          {steps.map((s) => (
            <div key={s.id} className={'step ' + (step >= s.id ? 'active' : '')}>
              <div className="step-circle">{s.id}</div>
              <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>{s.name}</div>
            </div>
          ))}
        </section>

        {loading && <div className="glass-card">Launching Scientific Modules...</div>}

        {step === 1 && (
          <div className="glass-card animate-fade-in">
            <h2>Acquire Multi-Omics Data</h2>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
              {['genomic', 'proteomic', 'metagenomic', 'scrna'].map(t => (
                <button key={t} className={'btn-primary ' + (omicsType === t ? '' : 'inactive')} onClick={() => setOmicsType(t)}>
                  {t.toUpperCase()}
                </button>
              ))}
              <button onClick={() => window.open('http://localhost:8001/api/v1/analysis/sample-data')} className="btn-primary" style={{ background: 'var(--accent-purple)' }}>
                Download Sample Dataset
              </button>
            </div>
            <div style={{ border: '2px dashed var(--border-glass)', padding: '4rem', borderRadius: '24px', textAlign: 'center' }}>
              <input type="file" id="file-upload" hidden onChange={handleFileUpload} />
              <label htmlFor="file-upload" className="btn-primary" style={{ display: 'inline-block' }}>Upload {omicsType.toUpperCase()} Data</label>
            </div>
          </div>
        )}

        {step > 1 && !data && (
            <div className="glass-card">Please upload data in Step 1 first.</div>
        )}

        {step === 2 && data && (
            <div className="animate-fade-in">
                <div className="grid-2">
                    <div className="glass-card">
                        <h2>Data Quality</h2>
                        <button className="btn-primary" onClick={() => runAnalysis('statistics')}>Generate Statistics</button>
                    </div>
                </div>
                {analysisResult?.summary && (
                    <div className="glass-card">
                        <h3>Feature Statistics</h3>
                        <pre style={{ color: 'var(--accent-cyan)' }}>{JSON.stringify(analysisResult.summary, null, 2)}</pre>
                    </div>
                )}
            </div>
        )}

        {step === 3 && data && (
             <div className="glass-card animate-fade-in">
                <h2>Differential Expression</h2>
                <button className="btn-primary" onClick={() => runAnalysis('process')}>Identify Biomarkers (FDR Corrected)</button>
             </div>
        )}

        {step === 4 && data && (
             <div className="glass-card animate-fade-in">
                <h2>PPI Network</h2>
                <button className="btn-primary" onClick={() => runAnalysis('network')}>Construct Protein Interaction Map</button>
             </div>
        )}

        {step === 5 && data && (
             <div className="glass-card animate-fade-in">
                <h2>Drug Targets & Pitch</h2>
                <button className="btn-primary" onClick={generateReport}>Generate Final Pitch PDF</button>
                {reportUrl && <a href={reportUrl} download="Pitch_Report.pdf" className="btn-primary" style={{ marginLeft: '1rem' }}>Download Report</a>}
             </div>
        )}
      </main>
    </div>
  );
}

export default App;
