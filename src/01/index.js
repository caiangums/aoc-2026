import { readFile } from '_utils/file'

const multiplyOccurrences = (occurrences) =>
  occurrences.reduce((acc, curr) => curr[0] * acc, 1)

const solve = (data) => {
  const numbersMap = new Map()
  const numbersList = data
    .split('\n')
    .slice(0, -1)
    .map((num) => parseInt(num))

  for (const number of numbersList) {
    if (!numbersMap.has(number)) {
      numbersMap.set(number, 1)
      continue
    }

    numbersMap.set(number, numbersMap.get(number) + 1)
  }

  const occurrences = Array.from(numbersMap).sort((a, b) => b[1] - a[1])
  const topOccurrences = occurrences.slice(0, 3)
  let result = multiplyOccurrences(topOccurrences)

  console.log('> result 1:', result)

  const bottomOccurrences = occurrences.slice(-3)
  result = multiplyOccurrences(bottomOccurrences)

  console.log('> result 2:', result)
}

export default function () {
  console.log('--- Day 01: Dusty Shed ---')

  const data = readFile('01/input.in')

  return solve(data)
}
