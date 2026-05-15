import React from 'react'
import { ArrowLeft, CheckCircle2, Download, Route } from 'lucide-react'
import { DISTANCE_MATRIX, ROUTE_NODES } from '../utils/calculations'

export default function Level5View({ routeResult, onBack, onExport }) {
  return (
    <div className="animate-slide-right">
      <div className="bg-gradient-to-br from-cyan-900/20 via-slate-800 to-slate-800 rounded-xl p-6 sm:p-8 border border-cyan-700/50 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-cyan-300 mb-4">Level 5: Critical Route Recovery</h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Determine the minimum-cost emergency packet route from {routeResult.source} to {routeResult.destination}.
              Unreachable links are marked with infinity and ignored during route updates.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 min-w-0 lg:min-w-96">
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Source</p>
              <p className="text-2xl font-bold text-cyan-400">{routeResult.source}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Target</p>
              <p className="text-2xl font-bold text-orange-400">{routeResult.destination}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Min Cost</p>
              <p className="text-2xl font-bold text-emerald-400">{routeResult.minimumCost}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_390px] gap-6 mb-8">
          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 overflow-x-auto">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Distance Matrix</h3>
            <table className="w-full min-w-[620px] text-xs sm:text-sm text-center">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="p-3" />
                  {ROUTE_NODES.map(node => (
                    <th key={node} className="p-3 text-cyan-300">{node}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DISTANCE_MATRIX.map((row, rowIndex) => (
                  <tr key={ROUTE_NODES[rowIndex]} className="border-b border-slate-800 hover:bg-slate-800/60">
                    <th className="p-3 text-left text-cyan-300">{ROUTE_NODES[rowIndex]}</th>
                    {row.map((value, columnIndex) => (
                      <td
                        key={`${ROUTE_NODES[rowIndex]}-${ROUTE_NODES[columnIndex]}`}
                        className={`p-3 font-bold ${
                          routeResult.pathIndexes.includes(rowIndex) && routeResult.pathIndexes.includes(columnIndex) && value > 0
                            ? 'text-emerald-300'
                            : value === Infinity
                              ? 'text-slate-600'
                              : 'text-slate-200'
                        }`}
                      >
                        {value === Infinity ? '∞' : value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Shortest Valid Route</h3>
            <div className="space-y-3 mb-6">
              {routeResult.path.map((node, index) => (
                <div key={node} className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                  <p className="text-slate-100 font-bold text-sm">
                    {index + 1}. {node}
                  </p>
                  <p className="text-xs text-slate-500">
                    {index === 0 ? 'Source node' : index === routeResult.path.length - 1 ? 'Destination node' : 'Traversal node'}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-slate-800 rounded-lg p-4 border border-cyan-500/30">
              <div className="flex items-center gap-3 mb-2">
                <Route className="text-cyan-300" size={22} />
                <p className="text-sm text-slate-300">Final Access Code</p>
              </div>
              <p className="text-4xl font-bold text-cyan-300">{routeResult.accessCode}</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 mb-6">
          <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Dijkstra Trace</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {routeResult.iterations.map(iteration => (
              <div key={iteration.node} className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                <p className="text-cyan-300 font-bold text-sm mb-1">
                  Step {iteration.step}: finalize {iteration.node}
                </p>
                <p className="text-xs text-slate-400">Distance {iteration.distance}</p>
              </div>
            ))}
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
          <div className="flex-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 py-3 px-6 text-cyan-200 font-bold flex items-center justify-center gap-2 text-sm sm:text-base">
            <CheckCircle2 size={20} />
            Recovery Complete
          </div>
        </div>
      </div>
    </div>
  )
}
