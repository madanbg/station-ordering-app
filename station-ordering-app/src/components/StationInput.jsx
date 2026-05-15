import React from 'react'
import { RotateCcw, Download } from 'lucide-react'

export default function StationInput({
  inputValue,
  onInputChange,
  onAddStations,
  onReset,
  onExport,
  totalStations,
  inversionCount,
}) {
  return (
    <div className="lg:col-span-1 bg-slate-800 rounded-xl p-6 border border-slate-700 card-hover">
      <h2 className="text-lg sm:text-xl font-bold text-slate-200 mb-4">Input Stations</h2>
      <div className="space-y-4">
        <textarea
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="QA,FM,BT,HX,DP,AK,RC,LM,ZF,KN,PE,CU,SJ,VG"
          className="w-full h-20 sm:h-24 bg-slate-900 border border-slate-600 rounded-lg p-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none text-sm"
        />
        <div className="flex gap-2">
          <button
            onClick={onAddStations}
            className="flex-1 btn-primary py-2 px-4 rounded-lg text-sm sm:text-base"
          >
            Load
          </button>
          <button
            onClick={onReset}
            className="bg-slate-700 hover:bg-slate-600 text-slate-200 p-2 rounded-lg transition-colors"
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
        </div>
        <button
          onClick={onExport}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <Download size={16} />
          Export
        </button>
      </div>

      {/* Statistics */}
      <div className="mt-6 pt-6 border-t border-slate-700 space-y-3">
        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-slate-400 text-xs">Total Stations</p>
          <p className="text-2xl font-bold text-blue-400">{totalStations}</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-slate-400 text-xs">Inversions</p>
          <p className="text-2xl font-bold text-red-400">{inversionCount}</p>
        </div>
        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-slate-400 text-xs">Status</p>
          <p className="text-lg font-bold text-emerald-400">✓ Ready</p>
        </div>
      </div>
    </div>
  )
}
