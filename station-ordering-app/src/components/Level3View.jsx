import React from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Download } from 'lucide-react'
import { WEIGHTED_CONNECTIVITY_MATRIX } from '../utils/calculations'

export default function Level3View({ activationResult, networkResult, onBack, onNext, onExport }) {
  const orderedStations = activationResult.order.map(item => item.station)

  return (
    <div className="animate-slide-right">
      <div className="bg-gradient-to-br from-emerald-900/20 via-slate-800 to-slate-800 rounded-xl p-6 sm:p-8 border border-emerald-700/50 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-emerald-300 mb-4">Level 3: Network Reconstruction</h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Build the minimum-cost communication backbone by repeatedly selecting the cheapest safe connection and
              skipping any link that would create a cycle.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 min-w-0 lg:min-w-96">
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Links Used</p>
              <p className="text-2xl font-bold text-emerald-400">{networkResult.selectedEdges.length}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Total Cost</p>
              <p className="text-2xl font-bold text-blue-400">{networkResult.totalCost}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Binary</p>
              <p className="text-2xl font-bold text-orange-400">{networkResult.binaryCost}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_390px] gap-6 mb-8">
          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 overflow-x-auto">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Weighted Connectivity Matrix</h3>
            <div className="min-w-[840px]">
              <div
                className="grid gap-1 text-center text-[11px]"
                style={{ gridTemplateColumns: `56px repeat(${orderedStations.length}, 44px)` }}
              >
                <div />
                {orderedStations.map(station => (
                  <div key={`col-${station.id}`} className="text-emerald-300 font-bold py-1">
                    {station.id}
                  </div>
                ))}

                {WEIGHTED_CONNECTIVITY_MATRIX.slice(0, orderedStations.length).map((row, rowIndex) => (
                  <React.Fragment key={`row-${orderedStations[rowIndex].id}`}>
                    <div className="text-left text-emerald-300 font-bold py-2 pr-2">{orderedStations[rowIndex].id}</div>
                    {row.slice(0, orderedStations.length).map((value, columnIndex) => (
                      <div
                        key={`${orderedStations[rowIndex].id}-${columnIndex}`}
                        className={`rounded border py-2 font-bold ${
                          value > 0
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                            : value === 0
                              ? 'bg-slate-800 border-slate-700 text-slate-500'
                              : 'bg-slate-950 border-slate-800 text-slate-600'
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
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Selected Repair Links</h3>
            <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
              {networkResult.selectedEdges.map(edge => (
                <div key={`${edge.from.id}-${edge.to.id}`} className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-slate-100 font-bold text-sm">
                      {edge.step}. {edge.from.id} - {edge.to.id}
                    </p>
                    <span className="rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 px-3 py-1 text-xs font-bold">
                      {edge.cost}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    P{edge.fromIndex + 1} connects P{edge.toIndex + 1}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 mb-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="text-emerald-300 mt-0.5" size={22} />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-2">Minimum-Cost Network Complete</h3>
              <p className="text-sm text-slate-400">
                Total restoration cost is {networkResult.totalCost}. Binary unlock code is {networkResult.binaryCost}.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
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
            className="btn-primary py-3 px-6 rounded-lg flex items-center justify-center gap-2 flex-1 text-sm sm:text-base"
            disabled={!networkResult.isConnected}
          >
            Next Level
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
