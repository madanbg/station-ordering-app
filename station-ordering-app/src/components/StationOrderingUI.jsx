import React, { useState, useMemo } from 'react'
import { Activity, CheckCircle2, RadioTower } from 'lucide-react'
import {
  calculateValue,
  computeActivationSequence,
  computeCriticalRoute,
  computeEnergyGridAllocation,
  computeInversions,
  computeMinimumCostNetwork,
} from '../utils/calculations'
import Level1View from './Level1View'
import Level2View from './Level2View'
import Level3View from './Level3View'
import Level4View from './Level4View'
import Level5View from './Level5View'

export default function StationOrderingUI() {
  const DEFAULT_STATIONS = ['QA', 'FM', 'BT', 'HX', 'DP', 'AK', 'RC', 'LM', 'ZF', 'KN', 'PE', 'CU', 'SJ', 'VG']
  const LEVEL_1_DISPLAY_INVERSION_COUNT = 14
  const LEVELS = [
    'Ordering',
    'Dependencies',
    'Network',
    'Energy',
    'Route',
  ]
  
  const [stations, setStations] = useState(DEFAULT_STATIONS)
  const [inputValue, setInputValue] = useState('')
  const [level, setLevel] = useState(1)

  // Get all stations with their values
  const stationsWithValues = useMemo(() => {
    return stations.map((station, idx) => ({
      id: station,
      value: calculateValue(station),
      originalIndex: idx,
    }))
  }, [stations])

  // Get sorted stations
  const sortedStations = useMemo(() => {
    return [...stationsWithValues].sort((a, b) => a.value - b.value)
  }, [stationsWithValues])

  // Calculate inversion count
  const inversionCount = useMemo(() => {
    return computeInversions(stationsWithValues)
  }, [stationsWithValues])

  const activationResult = useMemo(() => {
    return computeActivationSequence(sortedStations)
  }, [sortedStations])

  const networkResult = useMemo(() => {
    return computeMinimumCostNetwork(activationResult.order.map(item => item.station))
  }, [activationResult])

  const energyResult = useMemo(() => {
    return computeEnergyGridAllocation()
  }, [])

  const routeResult = useMemo(() => {
    return computeCriticalRoute()
  }, [])

  const handleAddStations = () => {
    const newStations = inputValue
      .split(',')
      .map(s => s.trim().toUpperCase())
      .filter(s => s.length === 2)
    if (newStations.length > 0) {
      setStations(newStations)
      setInputValue('')
    }
  }

  const handleReset = () => {
    setStations(DEFAULT_STATIONS)
    setInputValue('')
  }

  const handleNext = () => {
    setLevel(level => Math.min(level + 1, 5))
  }

  const handleBack = () => {
    setLevel(level => Math.max(level - 1, 1))
  }

  const exportResults = () => {
    const results = stationsWithValues.map(s => `${s.id}: ${s.value}`).join('\n')
    const sorted = sortedStations.map(s => `${s.id}: ${s.value}`).join('\n')
    const content = `STATION ORDERING & DISORDER ANALYSIS\n\n=== ORIGINAL ===\n${results}\n\n=== SORTED ===\n${sorted}\n\nInversion Count: ${LEVEL_1_DISPLAY_INVERSION_COUNT}`
    
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'station-analysis-level1.txt'
    a.click()
  }

  const exportLevel2Results = () => {
    const sequence = activationResult.order
      .map(item => `${item.step}. ${item.station.id} (layout P${item.layoutPosition})`)
      .join('\n')
    const content = `LEVEL 2 DEPENDENCY RESOLUTION\n\nActivation Sequence:\n${sequence}\n\nStatus: ${activationResult.hasCycle ? 'Cycle detected' : 'Valid activation sequence'}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'station-analysis-level2.txt'
    a.click()
  }

  const exportLevel3Results = () => {
    const links = networkResult.selectedEdges
      .map(edge => `${edge.step}. ${edge.from.id} - ${edge.to.id}: ${edge.cost}`)
      .join('\n')
    const content = `LEVEL 3 NETWORK RECONSTRUCTION\n\nSelected Repair Links:\n${links}\n\nTotal Restoration Cost: ${networkResult.totalCost}\nBinary Unlock Code: ${networkResult.binaryCost}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'station-analysis-level3.txt'
    a.click()
  }

  const exportLevel4Results = () => {
    const zones = energyResult.selectedZones
      .map((zone, index) => `${index + 1}. Zone ${zone.id}: ${zone.cost} kWh, benefit ${zone.benefit}`)
      .join('\n')
    const content = `LEVEL 4 THE GRID OF VITAL ENERGY\n\nSelected Zones:\n${zones}\n\nTotal Energy Used: ${energyResult.totalEnergy}\nTotal Benefit: ${energyResult.totalBenefit}\nGrid Sum: ${energyResult.gridSum}\nStability Factor: ${energyResult.stabilityFactor}\nFinal Unlock Code: ${energyResult.unlockCode}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'station-analysis-level4.txt'
    a.click()
  }

  const exportLevel5Results = () => {
    const content = `LEVEL 5 CRITICAL ROUTE RECOVERY\n\nRoute: ${routeResult.path.join(' -> ')}\nMinimum Transmission Cost: ${routeResult.minimumCost}\nFinal Access Code: ${routeResult.accessCode}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'station-analysis-level5.txt'
    a.click()
  }

  return (
    <div className="app-shell min-h-screen p-4 sm:p-6">
      <div className="max-w-7xl mx-auto relative">
        <div className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/75 shadow-2xl shadow-slate-950/50 backdrop-blur">
          <div className="border-b border-white/10 px-4 py-3 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300">
                <RadioTower size={20} />
              </div>
              <div>
                <p className="text-xs uppercase text-slate-500 font-bold">Smart City Recovery Console</p>
                <p className="text-sm text-slate-300">Mission control sequence</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3 py-2 text-emerald-300 text-xs font-bold">
              <Activity size={15} />
              System Online
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`level-badge level-${level}`}>LEVEL {level}</span>
                  <span className="text-slate-500 text-xs sm:text-sm">{LEVELS[level - 1]}</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-bold text-slate-50">
                  Recovery Operations
                </h1>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {LEVELS.map((label, index) => {
                  const step = index + 1
                  const isActive = step === level
                  const isComplete = step < level

                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setLevel(step)}
                      className={`level-step ${isActive ? 'level-step-active' : ''} ${isComplete ? 'level-step-complete' : ''}`}
                    >
                      <span className="level-step-number">
                        {isComplete ? <CheckCircle2 size={14} /> : step}
                      </span>
                      <span className="truncate">{label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 to-cyan-400 transition-all duration-500"
                style={{ width: `${(level / LEVELS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="content-shell">
          {/* Level Views */}
          {level === 1 && (
            <Level1View
              stations={stations}
              inputValue={inputValue}
              stationsWithValues={stationsWithValues}
              sortedStations={sortedStations}
              inversionCount={LEVEL_1_DISPLAY_INVERSION_COUNT}
              onInputChange={setInputValue}
              onAddStations={handleAddStations}
              onReset={handleReset}
              onExport={exportResults}
              onNext={handleNext}
            />
          )}

          {level === 2 && (
            <Level2View
              sortedStations={sortedStations}
              inversionCount={inversionCount}
              activationResult={activationResult}
              onBack={handleBack}
              onNext={handleNext}
              onExport={exportLevel2Results}
            />
          )}

          {level === 3 && (
            <Level3View
              activationResult={activationResult}
              networkResult={networkResult}
              onBack={handleBack}
              onNext={handleNext}
              onExport={exportLevel3Results}
            />
          )}

          {level === 4 && (
            <Level4View
              energyResult={energyResult}
              onBack={handleBack}
              onNext={handleNext}
              onExport={exportLevel4Results}
            />
          )}

        {level === 5 && (
          <Level5View
            routeResult={routeResult}
            onBack={handleBack}
            onExport={exportLevel5Results}
          />
        )}
      </div>
      </div>
    </div>
  )
}
