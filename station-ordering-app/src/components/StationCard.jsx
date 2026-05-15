import React from 'react'

export default function StationCard({
  station,
  index,
  colorClass = 'text-blue-400',
  valueColor = 'text-emerald-400',
}) {
  return (
    <div className="animate-in">
      <div className="bg-slate-900/80 rounded-lg p-3 flex justify-between items-center border border-slate-800 hover:border-blue-400/40 hover:bg-slate-850 transition-colors card-hover text-sm">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-slate-500 font-mono w-8 rounded-md bg-slate-950/70 text-center py-1">#{index + 1}</span>
          <span className={`${colorClass} font-bold`}>{station.id}</span>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-xs">Value</p>
          <p className={`${valueColor} font-bold`}>{station.value}</p>
        </div>
      </div>
    </div>
  )
}
