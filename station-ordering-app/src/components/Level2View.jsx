import React, { useMemo } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Download } from 'lucide-react'
import { DEPENDENCY_MATRIX, getDependencyRows } from '../utils/calculations'

export default function Level2View({
  sortedStations,
  inversionCount,
  activationResult,
  onBack,
  onNext,
  onExport,
}) {
  const dependencyRows = useMemo(() => getDependencyRows(sortedStations), [sortedStations])
  const dependencyCount = DEPENDENCY_MATRIX
    .slice(0, sortedStations.length)
    .flatMap(row => row.slice(0, sortedStations.length))
    .filter(Boolean).length

  return (
    <div className="animate-slide-right">
      <div className="bg-gradient-to-br from-purple-900/20 via-slate-800 to-slate-800 rounded-xl p-6 sm:p-8 border border-purple-700/50 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-purple-300 mb-4">Level 2: Dependency Resolution</h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              The sorted Level 1 station order is used as the row and column reference. A value of 1 means the row station
              depends on the column station, so dependencies must activate first.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 min-w-0 lg:min-w-96">
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Stations</p>
              <p className="text-2xl font-bold text-purple-400">{sortedStations.length}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Links</p>
              <p className="text-2xl font-bold text-blue-400">{dependencyCount}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Disorder</p>
              <p className="text-2xl font-bold text-orange-400">{inversionCount}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-6 mb-8">
          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 overflow-x-auto">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Dependency Matrix</h3>
            <div className="min-w-[820px]">
              <div
                className="grid gap-1 text-center text-[11px]"
                style={{ gridTemplateColumns: `56px repeat(${sortedStations.length}, 44px)` }}
              >
                <div />
                {sortedStations.map(station => (
                  <div key={`col-${station.id}`} className="text-purple-300 font-bold py-1">
                    {station.id}
                  </div>
                ))}

                {dependencyRows.map(({ station, row }) => (
                  <React.Fragment key={`row-${station.id}`}>
                    <div className="text-left text-purple-300 font-bold py-2 pr-2">{station.id}</div>
                    {row.map((value, index) => (
                      <div
                        key={`${station.id}-${index}`}
                        className={`rounded border py-2 font-bold ${
                          value
                            ? 'bg-purple-500/25 border-purple-400 text-purple-100'
                            : 'bg-slate-800 border-slate-700 text-slate-500'
                        }`}
                      >
                        {value}
                      </div>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Activation Sequence</h3>
            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {activationResult.order.map(item => (
                <div
                  key={item.station.id}
                  className="flex items-center gap-3 bg-slate-800 rounded-lg p-3 border border-slate-700"
                >
                  <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 flex items-center justify-center text-xs font-bold">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-slate-100 font-bold">{item.station.id}</p>
                    <p className="text-xs text-slate-500">Layout P{item.layoutPosition} | value {item.station.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 mb-6">
          <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Prerequisite Check</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {dependencyRows.map(({ station, dependencies }) => (
              <div key={`dep-${station.id}`} className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                <p className="text-purple-300 font-bold text-sm mb-1">{station.id}</p>
                <p className="text-xs text-slate-400">
                  {dependencies.length > 0
                    ? dependencies.map(dependency => dependency.id).join(', ')
                    : 'No prerequisite'}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-emerald-300 flex-1">
            <CheckCircle2 size={18} />
            {activationResult.hasCycle ? 'Conflict found in matrix' : 'All dependency constraints are satisfied'}
          </div>
          <button
            onClick={onBack}
            className="btn-secondary py-3 px-6 rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <button
            onClick={onExport}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Download size={18} />
            Export
          </button>
          <button
            onClick={onNext}
            className="btn-primary py-3 px-6 rounded-lg flex items-center justify-center gap-2 text-sm sm:text-base"
            disabled={activationResult.hasCycle}
          >
            Continue
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
