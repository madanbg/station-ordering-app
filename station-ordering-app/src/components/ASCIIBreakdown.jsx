import React from 'react'

export default function ASCIIBreakdown({ stationsWithValues }) {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-8">
      <h2 className="text-lg sm:text-xl font-bold text-slate-200 mb-4">ASCII Calculation</h2>
      <p className="text-slate-400 text-xs sm:text-sm mb-4">Value = ASCII(letter₁) + ASCII(letter₂)</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 sm:gap-3">
        {stationsWithValues.map((station) => (
          <div
            key={station.id}
            className="bg-slate-900 rounded-lg p-3 text-center card-hover border border-slate-700 hover:border-blue-500 text-xs sm:text-sm"
          >
            <p className="text-blue-400 font-bold mb-1">{station.id}</p>
            <p className="text-slate-400 text-xs mb-1">
              {station.id.charCodeAt(0)}+{station.id.charCodeAt(1)}
            </p>
            <p className="text-emerald-400 font-bold">{station.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
