import React from 'react'
import { ArrowLeft, ArrowRight, BatteryCharging, Download } from 'lucide-react'
import { ENERGY_CAPACITY, ENERGY_ZONES } from '../utils/calculations'

export default function Level4View({ energyResult, onBack, onNext, onExport }) {
  return (
    <div className="animate-slide-right">
      <div className="bg-gradient-to-br from-orange-900/20 via-slate-800 to-slate-800 rounded-xl p-6 sm:p-8 border border-orange-700/50 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-orange-300 mb-4">Level 4: The Grid of Vital Energy</h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              Select the strongest zone activation plan without crossing the energy limit. Synchronization rules are applied
              immediately, so the activation order changes the final cost and benefit.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 min-w-0 lg:min-w-96">
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Capacity</p>
              <p className="text-2xl font-bold text-orange-400">{ENERGY_CAPACITY}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Energy Used</p>
              <p className="text-2xl font-bold text-blue-400">{energyResult.totalEnergy}</p>
            </div>
            <div className="bg-slate-900 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">Benefit</p>
              <p className="text-2xl font-bold text-emerald-400">{energyResult.totalBenefit}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_390px] gap-6 mb-8">
          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700 overflow-x-auto">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Energy Grid Data</h3>
            <table className="w-full min-w-[760px] text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-slate-400">
                  <th className="text-left p-3">Zone</th>
                  <th className="text-left p-3">Energy Cost</th>
                  <th className="text-left p-3">Base Benefit</th>
                  <th className="text-left p-3">Synchronization Rule</th>
                </tr>
              </thead>
              <tbody>
                {ENERGY_ZONES.map(zone => (
                  <tr key={zone.id} className="border-b border-slate-800 hover:bg-slate-800/60">
                    <td className="p-3 text-orange-300 font-bold">{zone.name}</td>
                    <td className="p-3 text-blue-300">{zone.id === 'B' ? '8 -> 5' : zone.baseCost}</td>
                    <td className="p-3 text-emerald-300">{zone.id === 'C' ? '9 -> 13' : zone.baseBenefit}</td>
                    <td className="p-3 text-slate-300">{zone.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Best Activation Order</h3>
            <div className="space-y-2">
              {energyResult.selectedZones.map((zone, index) => (
                <div key={zone.id} className="bg-slate-800 rounded-lg p-3 border border-slate-700">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-slate-100 font-bold text-sm">
                      {index + 1}. Zone {zone.id}
                    </p>
                    <span className="rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 px-3 py-1 text-xs font-bold">
                      {zone.cost} kWh
                    </span>
                  </div>
                  <p className="text-xs text-emerald-300 mt-1">Benefit {zone.benefit}</p>
                  {zone.notes.length > 0 && (
                    <p className="text-xs text-slate-500 mt-1">{zone.notes.join('; ')}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700">
            <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-4">Verification Protocol</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
                <span className="text-slate-400">Grid Sum</span>
                <span className="text-slate-100 font-bold">
                  {energyResult.totalBenefit} + {energyResult.totalEnergy} + {energyResult.selectedCount} = {energyResult.gridSum}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
                <span className="text-slate-400">Stability Factor</span>
                <span className="text-slate-100 font-bold">{energyResult.stabilityFactor}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-800 pb-2">
                <span className="text-slate-400">Numeric Access Key</span>
                <span className="text-slate-100 font-bold">{energyResult.numericAccessKey}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-400">Synchronization Constant</span>
                <span className="text-slate-100 font-bold">+{energyResult.synchronizationConstant}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-lg p-4 sm:p-6 border border-slate-700">
            <div className="flex items-start gap-3">
              <BatteryCharging className="text-orange-300 mt-0.5" size={24} />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-200 mb-2">Final Unlock Code</h3>
                <p className="text-4xl font-bold text-orange-300 mb-3">{energyResult.unlockCode}</p>
                <p className="text-sm text-slate-400">
                  Final numeric key {energyResult.finalNumericKey}, with GRID appended.
                </p>
              </div>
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
          >
            Next Level
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
