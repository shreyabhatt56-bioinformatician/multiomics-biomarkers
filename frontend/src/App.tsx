import { useState } from 'react'
import { LayoutDashboard, FileUp, Activity, Share2, Settings } from 'lucide-react'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold tracking-tight">Biomarker Studio</h1>
          <p className="text-slate-400 text-xs">Phylobandits v0.1</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('upload')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'upload' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <FileUp size={20} />
            <span>Data Upload</span>
          </button>
          <button 
            onClick={() => setActiveTab('analysis')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'analysis' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`}
          >
            <Activity size={20} />
            <span>Analysis</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="w-full flex items-center space-x-3 px-4 py-2 text-slate-400 hover:bg-slate-800 rounded-lg">
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-lg font-medium text-slate-800 capitalize">{activeTab}</h2>
          <div className="flex items-center space-x-4">
            <button className="bg-slate-100 p-2 rounded-full text-slate-500 hover:bg-slate-200">
              <Share2 size={18} />
            </button>
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
              SB
            </div>
          </div>
        </header>

        <section className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Project Card */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                  <Activity size={24} />
                </div>
                <span className="text-xs font-medium bg-green-100 text-green-700 px-2.5 py-1 rounded-full">Completed</span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Pan-Cancer Multi-Omics</h3>
              <p className="text-slate-500 text-sm mb-4 line-clamp-2">Integrated analysis of RNA-seq and Proteomics data from TCGA...</p>
              <div className="flex items-center text-xs text-slate-400 space-x-3">
                <span>124 Samples</span>
                <span>•</span>
                <span>Mar 30, 2026</span>
              </div>
            </div>

            {/* Placeholder for creating new project */}
            <button className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-all">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-3">
                <span className="text-2xl">+</span>
              </div>
              <span className="font-medium">New Project</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
