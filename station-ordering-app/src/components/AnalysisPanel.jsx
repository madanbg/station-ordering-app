import React from 'react'

export default function AnalysisPanel({ inversionCount }) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-8">
      <h2 className="text-lg sm:text-xl font-bold text-slate-200 mb-4">Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-slate-900 rounded-lg p-4">
          <p className="text-slate-400 text-xs sm:text-sm mb-2">Inversion Count</p>
          <p className="text-2xl sm:text-3xl font-bold text-red-400">{inversionCount}</p>
          <p className="text-xs text-slate-500 mt-2">
            i &lt; j but value[i] &gt; value[j]
          </p>
        </div>
        <div className="bg-slate-900 rounded-lg p-4">
          <p className="text-slate-400 text-xs sm:text-sm mb-2">Status</p>
          <p className="text-2xl sm:text-3xl font-bold text-emerald-400">Ready</p>
          <p className="text-xs text-slate-500 mt-2">
            Proceed to Level 2
          </p>
        </div>
      </div>
    </div>
  )
}
