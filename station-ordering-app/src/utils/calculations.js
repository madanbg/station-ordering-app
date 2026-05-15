/**
 * Calculate ASCII value for a station
 * @param {string} station - Station ID (2 letters)
 * @returns {number} Sum of ASCII values
 */
export function calculateValue(station) {
  return station.charCodeAt(0) + station.charCodeAt(1)
}

/**
 * Compute inversion count for array
 * An inversion is a pair (i, j) where i < j but value[i] > value[j]
 * @param {Array} stationsWithValues - Array of station objects with values
 * @returns {number} Total inversion count
 */
export function computeInversions(stationsWithValues) {
  let count = 0
  for (let i = 0; i < stationsWithValues.length; i++) {
    for (let j = i + 1; j < stationsWithValues.length; j++) {
      if (stationsWithValues[i].value > stationsWithValues[j].value) {
        count++
      }
    }
  }
  return count
}

/**
 * Sort stations by their ASCII values
 * @param {Array} stationsWithValues - Array of station objects
 * @returns {Array} Sorted array
 */
export function sortByValue(stationsWithValues) {
  return [...stationsWithValues].sort((a, b) => a.value - b.value)
}

/**
 * Get displacement of each station
 * @param {Array} sortedStations - Sorted array
 * @returns {Array} Array with displacement info
 */
export function getDisplacements(sortedStations) {
  return sortedStations.map((station, idx) => ({
    ...station,
    displacement: station.originalIndex - idx,
  }))
}

/**
 * Validate station ID format
 * @param {string} stationId - Station ID to validate
 * @returns {boolean} True if valid (2 uppercase letters)
 */
export function isValidStationId(stationId) {
  return /^[A-Z]{2}$/.test(stationId)
}

/**
 * Generate ASCII breakdown for display
 * @param {Array} stationsWithValues - Array of station objects
 * @returns {Array} Array with breakdown info
 */
export function getASCIIBreakdown(stationsWithValues) {
  return stationsWithValues.map(station => ({
    ...station,
    char1: station.id.charCodeAt(0),
    char2: station.id.charCodeAt(1),
  }))
}

export const DEPENDENCY_MATRIX = [
  [0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
  [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
]

export function getDependencyRows(sortedStations, matrix = DEPENDENCY_MATRIX) {
  return matrix.slice(0, sortedStations.length).map((row, rowIndex) => {
    const dependencies = row
      .slice(0, sortedStations.length)
      .map((value, columnIndex) => (value === 1 ? sortedStations[columnIndex] : null))
      .filter(Boolean)

    return {
      station: sortedStations[rowIndex],
      dependencies,
      row: row.slice(0, sortedStations.length),
    }
  })
}

export function computeActivationSequence(sortedStations, matrix = DEPENDENCY_MATRIX) {
  const total = sortedStations.length
  const normalizedMatrix = matrix.slice(0, total).map(row => row.slice(0, total))
  const remainingDependencies = normalizedMatrix.map(row => row.reduce((sum, value) => sum + value, 0))
  const dependents = Array.from({ length: total }, () => [])

  normalizedMatrix.forEach((row, stationIndex) => {
    row.forEach((depends, dependencyIndex) => {
      if (depends === 1) {
        dependents[dependencyIndex].push(stationIndex)
      }
    })
  })

  const ready = remainingDependencies
    .map((count, index) => (count === 0 ? index : null))
    .filter(index => index !== null)

  const order = []

  while (ready.length > 0) {
    const stationIndex = ready.shift()
    order.push(stationIndex)

    dependents[stationIndex].forEach(dependentIndex => {
      remainingDependencies[dependentIndex] -= 1
      if (remainingDependencies[dependentIndex] === 0) {
        ready.push(dependentIndex)
      }
    })
  }

  return {
    order: order.map((index, step) => ({
      step: step + 1,
      station: sortedStations[index],
      layoutPosition: index + 1,
    })),
    hasCycle: order.length !== total,
  }
}

export const WEIGHTED_CONNECTIVITY_MATRIX = [
  [0, 3, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
  [3, 0, 4, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
  [9, 4, 0, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1],
  [-1, 10, 2, 0, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1],
  [-1, -1, -1, 5, 0, 6, 11, -1, -1, -1, -1, -1, -1, -1],
  [-1, -1, -1, -1, 6, 0, 3, -1, -1, -1, -1, -1, -1, -1],
  [-1, -1, -1, -1, 11, 3, 0, 4, -1, -1, -1, -1, -1, -1],
  [-1, -1, -1, -1, -1, -1, 4, 0, 2, -1, -1, -1, -1, -1],
  [-1, -1, -1, -1, -1, -1, -1, 2, 0, 5, 8, -1, -1, -1],
  [-1, -1, -1, -1, -1, -1, -1, -1, 5, 0, 3, -1, -1, -1],
  [-1, -1, -1, -1, -1, -1, -1, -1, 8, 3, 0, 4, -1, -1],
  [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 0, 2, -1],
  [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 0, 7],
  [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 0],
]

export function computeMinimumCostNetwork(orderedStations, matrix = WEIGHTED_CONNECTIVITY_MATRIX) {
  const total = orderedStations.length
  const parent = Array.from({ length: total }, (_, index) => index)
  const rank = Array(total).fill(0)
  const edges = []

  const find = (node) => {
    if (parent[node] !== node) {
      parent[node] = find(parent[node])
    }
    return parent[node]
  }

  const union = (a, b) => {
    const rootA = find(a)
    const rootB = find(b)

    if (rootA === rootB) {
      return false
    }

    if (rank[rootA] < rank[rootB]) {
      parent[rootA] = rootB
    } else if (rank[rootA] > rank[rootB]) {
      parent[rootB] = rootA
    } else {
      parent[rootB] = rootA
      rank[rootA] += 1
    }

    return true
  }

  matrix.slice(0, total).forEach((row, fromIndex) => {
    row.slice(0, total).forEach((cost, toIndex) => {
      if (toIndex > fromIndex && cost > 0) {
        edges.push({
          fromIndex,
          toIndex,
          from: orderedStations[fromIndex],
          to: orderedStations[toIndex],
          cost,
        })
      }
    })
  })

  const selectedEdges = []
  const skippedEdges = []

  edges
    .sort((a, b) => a.cost - b.cost || a.fromIndex - b.fromIndex || a.toIndex - b.toIndex)
    .forEach(edge => {
      if (selectedEdges.length === total - 1) {
        return
      }

      if (union(edge.fromIndex, edge.toIndex)) {
        selectedEdges.push({
          ...edge,
          step: selectedEdges.length + 1,
        })
      } else {
        skippedEdges.push(edge)
      }
    })

  const totalCost = selectedEdges.reduce((sum, edge) => sum + edge.cost, 0)

  return {
    selectedEdges,
    skippedEdges,
    totalCost,
    binaryCost: totalCost.toString(2),
    isConnected: selectedEdges.length === total - 1,
  }
}

export const ENERGY_CAPACITY = 20

export const ENERGY_ZONES = [
  {
    id: 'A',
    name: 'Zone A',
    baseCost: 6,
    baseBenefit: 12,
    rule: 'If activated before Zone B, reduce Zone B cost from 8 to 5',
  },
  {
    id: 'B',
    name: 'Zone B',
    baseCost: 8,
    baseBenefit: 14,
    rule: 'Costs 5 only if Zone A was already activated',
  },
  {
    id: 'C',
    name: 'Zone C',
    baseCost: 5,
    baseBenefit: 9,
    rule: 'If selected after Zone D, gains an additional +4 benefit',
  },
  {
    id: 'D',
    name: 'Zone D',
    baseCost: 7,
    baseBenefit: 13,
    rule: 'Stabilizes nearby sectors when activated',
  },
  {
    id: 'E',
    name: 'Zone E',
    baseCost: 4,
    baseBenefit: 8,
    rule: 'If selected together with Zone C, reduce Zone C cost by 1',
  },
  {
    id: 'F',
    name: 'Zone F',
    baseCost: 3,
    baseBenefit: 0,
    rule: 'Consumes energy but provides no direct benefit',
  },
]

function getPermutations(items) {
  if (items.length <= 1) {
    return [items]
  }

  return items.flatMap((item, index) => {
    const remaining = [...items.slice(0, index), ...items.slice(index + 1)]
    return getPermutations(remaining).map(permutation => [item, ...permutation])
  })
}

function sumDigits(value) {
  return String(value)
    .split('')
    .reduce((sum, digit) => sum + Number(digit), 0)
}

export function evaluateEnergyOrder(order, zones = ENERGY_ZONES) {
  const selected = new Set(order)
  const activated = []
  const zoneState = Object.fromEntries(
    zones.map(zone => [
      zone.id,
      {
        ...zone,
        cost: zone.baseCost,
        benefit: zone.baseBenefit,
        notes: [],
      },
    ])
  )

  order.forEach(zoneId => {
    if (zoneId === 'B' && activated.includes('A')) {
      zoneState.B.cost = 5
      zoneState.B.notes.push('Zone A reduced this cost to 5')
    }

    if (zoneId === 'C' && selected.has('E')) {
      zoneState.C.cost = 4
      zoneState.C.notes.push('Zone E reduced this cost by 1')
    }

    if (zoneId === 'C' && activated.includes('D')) {
      zoneState.C.benefit = 13
      zoneState.C.notes.push('Zone D raised this benefit to 13')
    }

    activated.push(zoneId)
  })

  const selectedZones = order.map(zoneId => zoneState[zoneId])
  const totalEnergy = selectedZones.reduce((sum, zone) => sum + zone.cost, 0)
  const totalBenefit = selectedZones.reduce((sum, zone) => sum + zone.benefit, 0)

  return {
    order,
    selectedZones,
    totalEnergy,
    totalBenefit,
    isFeasible: totalEnergy <= ENERGY_CAPACITY,
  }
}

export function computeEnergyGridAllocation(zones = ENERGY_ZONES) {
  let best = null
  const zoneIds = zones.map(zone => zone.id)

  for (let mask = 1; mask < 2 ** zoneIds.length; mask += 1) {
    const selected = zoneIds.filter((_, index) => (mask & (1 << index)) !== 0)

    getPermutations(selected).forEach(order => {
      const result = evaluateEnergyOrder(order, zones)

      if (
        result.isFeasible &&
        (!best ||
          result.totalBenefit > best.totalBenefit ||
          (result.totalBenefit === best.totalBenefit && result.totalEnergy < best.totalEnergy) ||
          (result.totalBenefit === best.totalBenefit &&
            result.totalEnergy === best.totalEnergy &&
            result.order.length > best.order.length))
      ) {
        best = result
      }
    })
  }

  const selectedCount = best.order.length
  const gridSum = best.totalBenefit + best.totalEnergy + selectedCount
  const stabilityFactor = sumDigits(best.totalBenefit) * sumDigits(best.totalEnergy)
  const numericAccessKey = Math.trunc(gridSum + stabilityFactor / 3)
  const synchronizationConstant = selectedCount - 1
  const finalNumericKey = numericAccessKey + synchronizationConstant

  return {
    ...best,
    selectedCount,
    gridSum,
    stabilityFactor,
    numericAccessKey,
    synchronizationConstant,
    finalNumericKey,
    unlockCode: `${finalNumericKey}GRID`,
  }
}

export const ROUTE_NODES = ['Z1', 'Z2', 'Z3', 'Z4', 'Z5', 'Z6', 'Z7']

export const ROUTE_SOURCE = 'Z2'

export const ROUTE_DESTINATION = 'Z6'

export const DISTANCE_MATRIX = [
  [0, 6, 9, Infinity, 3, Infinity, 4],
  [6, 0, 5, 8, 2, Infinity, Infinity],
  [9, 5, 0, 4, 7, 12, Infinity],
  [Infinity, 8, 4, 0, 6, 9, 10],
  [3, 2, 7, 6, 0, 11, 8],
  [Infinity, Infinity, 12, 9, 11, 0, 3],
  [4, Infinity, Infinity, 10, 8, 3, 0],
]

export function computeCriticalRoute(
  nodes = ROUTE_NODES,
  matrix = DISTANCE_MATRIX,
  source = ROUTE_SOURCE,
  destination = ROUTE_DESTINATION
) {
  const sourceIndex = nodes.indexOf(source)
  const destinationIndex = nodes.indexOf(destination)
  const distances = Array(nodes.length).fill(Infinity)
  const previous = Array(nodes.length).fill(null)
  const visited = Array(nodes.length).fill(false)
  const iterations = []

  distances[sourceIndex] = 0

  for (let step = 1; step <= nodes.length; step += 1) {
    let current = -1

    for (let index = 0; index < nodes.length; index += 1) {
      if (!visited[index] && (current === -1 || distances[index] < distances[current])) {
        current = index
      }
    }

    if (current === -1 || distances[current] === Infinity) {
      break
    }

    visited[current] = true

    matrix[current].forEach((cost, neighbor) => {
      if (cost !== Infinity && !visited[neighbor] && distances[current] + cost < distances[neighbor]) {
        distances[neighbor] = distances[current] + cost
        previous[neighbor] = current
      }
    })

    iterations.push({
      step,
      node: nodes[current],
      distance: distances[current],
      distances: [...distances],
    })

    if (current === destinationIndex) {
      break
    }
  }

  const pathIndexes = []
  for (let current = destinationIndex; current !== null; current = previous[current]) {
    pathIndexes.unshift(current)
  }

  const path = pathIndexes.map(index => nodes[index])
  const accessCode = path.map(node => node.replace('Z', '')).join('')

  return {
    source,
    destination,
    path,
    pathIndexes,
    minimumCost: distances[destinationIndex],
    accessCode,
    distances,
    previous,
    iterations,
  }
}
