const MIN_GREEN_TIME = 10
const MAX_GREEN_TIME = 60

const calculateGreenTime = (priorityScore) => {
    const greenTime =
        MIN_GREEN_TIME +
        priorityScore * (MAX_GREEN_TIME - MIN_GREEN_TIME)

    return Math.round(greenTime)
}

const optimizeSignal = (trafficData) => {
    const roads = Object.entries(trafficData)

    if (roads.length === 0) {
        return null
    }

    // Find road with highest priority
    const [selectedRoad, selectedData] = roads.reduce(
        (highest, current) => {
            if (
                current[1].priority_score >
                highest[1].priority_score
            ) {
                return current
            }

            return highest
        }
    )

    const greenTime = calculateGreenTime(
        selectedData.priority_score
    )

    const signalState = {}

    for (const [road] of roads) {
        signalState[road] =
            road === selectedRoad
                ? "GREEN"
                : "RED"
    }

    return {
        selectedRoad,
        greenTime,
        signalState,
        priorityScore: selectedData.priority_score
    }
}

module.exports = {
    optimizeSignal
}