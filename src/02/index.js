import { readFile } from '_utils/file'

const WAYPOINTS = 'roygbv'.split('')
const WAYPOINTS_MOD = WAYPOINTS.length
const START = 'r'

const getDistanceFromInstructions = (instructions) => {
  let curr = START
  let distance = 0
  for (const next of instructions) {
    const currIdx = WAYPOINTS.indexOf(curr)
    const nextIdx = WAYPOINTS.indexOf(next)

    const currDistance = distance
    let nextDistance = 0

    if (currIdx === nextIdx) nextDistance += WAYPOINTS_MOD

    if (currIdx < nextIdx) nextDistance += (nextIdx - currIdx)

    if (currIdx > nextIdx) nextDistance += WAYPOINTS_MOD - (currIdx - nextIdx)

    distance += nextDistance
    curr = next
  }

  return distance
}

const rearrange = (instructions) => {
  const newInstructions = []
  // start with 'r' but search backwards to maximize possible distances
  const iterator = [WAYPOINTS[0], ...Array.from(WAYPOINTS.slice(1).reverse())]

  for (const curr of iterator) {
    // find occurrences
    const occurrences = (instructions.match(new RegExp(curr, 'g')) || []).length

    // concat it
    newInstructions.push(...Array.from({ length: occurrences }, () => curr))
  }

  return newInstructions.join('')
}

const solve = (data) => {
  const instructions = data.split('').slice(0, -1).join('')
  let result = getDistanceFromInstructions(instructions)

  console.log('> result 1:', result)

  const rearrangedInstructions = rearrange(instructions)
  result = getDistanceFromInstructions(rearrangedInstructions)

  console.log('> result 2:', result)
}

export default function () {
  console.log('--- Day 02: Fulminating Farmland ---')

  const data = readFile('02/input.in')

  return solve(data)
}
