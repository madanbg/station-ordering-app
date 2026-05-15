import React from 'react'
import { ArrowRight } from 'lucide-react'
import StationCard from './StationCard'
import StationInput from './StationInput'
import ASCIIBreakdown from './ASCIIBreakdown'
import AnalysisPanel from './AnalysisPanel'

export default function Level1View({
  stations,
  inputValue,
  stationsWithValues,
  sortedStations,
  inversionCount,
  onInputChange,
  onAddStations,
  onReset,
  onExport,
  onNext,
}) {
  return (
    <div className="animate-slide-right">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <StationInput
          inputValue={inputValue}
          onInputChange={onInputChange}
          onAddStations={onAddStations}
          onReset={onReset}
          onExport={onExport}
          totalStations={stations.length}
          inversionCount={inversionCount}
        />

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-lg sm:text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-sm shadow-blue-400/60" />
            Original
          </h2>
          <div className="space-y-2 max-h-80 sm:max-h-96 overflow-y-auto">
            {stationsWithValues.map((station, idx) => (
              <StationCard
                key={`${station.id}-${idx}`}
                station={station}
                index={idx}
                colorClass="text-blue-400"
                valueColor="text-emerald-400"
              />
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
          <h2 className="text-lg sm:text-xl font-bold text-slate-200 mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/60" />
            Sorted
          </h2>
          <div className="space-y-2 max-h-80 sm:max-h-96 overflow-y-auto">
            {sortedStations.map((station, idx) => (
              <StationCard
                key={`sorted-${station.id}-${idx}`}
                station={station}
                index={idx}
                colorClass="text-emerald-400"
                valueColor="text-blue-400"
              />
            ))}
          </div>
        </div>
      </div>

      <ASCIIBreakdown stationsWithValues={stationsWithValues} />
      <AnalysisPanel inversionCount={inversionCount} />

      <div className="flex justify-end gap-4 mb-4">
        <button
          onClick={onNext}
          className="btn-primary py-3 px-6 rounded-lg flex items-center gap-2 text-sm sm:text-base"
        >
          Next Level
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  )
}
