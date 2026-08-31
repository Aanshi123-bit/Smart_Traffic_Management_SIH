const VEHICLE_WEIGHTS = {
    bike: 0.5,
    car: 1.0,
    auto: 1.2,
    bus: 3.0,
    truck: 4.0
}

const VEHICLE_LENGTHS = {
    bike: 2.0,
    car: 4.5,
    auto: 3.0,
    bus: 10.0,
    truck: 12.0
}

const AVG_VEHICLE_SPACING = 6

const calculateDensity = (vehicles, roadLength, laneCount) => {
    let weightedCount = 0

    for (const vehicle of vehicles) {
        weightedCount +=
            VEHICLE_WEIGHTS[vehicle.vehicle_type] ?? 1.0
    }

    const theoreticalCapacity =
        (roadLength * laneCount) / AVG_VEHICLE_SPACING

    if (theoreticalCapacity <= 0) {
        return 0
    }

    const density = weightedCount / theoreticalCapacity

    return Math.min(Number(density.toFixed(3)), 1)
}

const calculateQueueLength = (vehicles) => {
    let queueLength = 0

    for (const vehicle of vehicles) {
        if ((vehicle.speed ?? 0) < 2) {
            queueLength +=
                VEHICLE_LENGTHS[vehicle.vehicle_type] ?? 4.5
        }
    }

    return Number(queueLength.toFixed(2))
}

const calculateWaitingTime = (vehicles, currentTime) => {
    if (vehicles.length === 0) {
        return 0
    }

    const waitingTimes = []

    for (const vehicle of vehicles) {
        const arrivalTime = vehicle.arrival_time
    ? new Date(vehicle.arrival_time).getTime()
    : currentTime

waitingTimes.push(
    Math.max(currentTime - arrivalTime, 0)
)
    }

    const average =
        waitingTimes.reduce(
            (sum, time) => sum + time,
            0
        ) / waitingTimes.length

    return Number(average.toFixed(2))
}

const calculatePriorityScore = (
    density,
    queueRatio,
    waitRatio
) => {
    const score =
        0.4 * density +
        0.3 * queueRatio +
        0.3 * waitRatio

    return Number(score.toFixed(3))
}

const classifyTraffic = (score) => {
    if (score < 0.25) {
        return "LOW"
    }

    if (score < 0.50) {
        return "MEDIUM"
    }

    if (score < 0.75) {
        return "HIGH"
    }

    return "SEVERE"
}

const analyzeTraffic = (roadsData, currentTime) => {
    const results = {}
    const roadWaitingTimes = {}

    for (const [roadName, road] of Object.entries(roadsData)) {
        roadWaitingTimes[roadName] =
            calculateWaitingTime(
                road.vehicles ?? [],
                currentTime
            )
    }

    const maxWait = Math.max(
        ...Object.values(roadWaitingTimes),
        0
    )

    for (const [roadName, road] of Object.entries(roadsData)) {
        const vehicles = road.vehicles ?? []

        const roadLength = road.road_length ?? 0
        const laneCount = road.lane_count ?? 1

        const density = calculateDensity(
            vehicles,
            roadLength,
            laneCount
        )

        const queueLength =
            calculateQueueLength(vehicles)

        const avgWait =
            roadWaitingTimes[roadName]

        const queueRatio = Math.min(
            roadLength
                ? queueLength / roadLength
                : 0,
            1
        )

        const waitRatio =
            maxWait
                ? avgWait / maxWait
                : 0

        const priorityScore =
            calculatePriorityScore(
                density,
                queueRatio,
                waitRatio
            )

        results[roadName] = {
            vehicle_count: vehicles.length,
            priority_score: priorityScore,
            traffic_class: classifyTraffic(priorityScore),
            density,
            queue_length_m: queueLength,
            avg_waiting_time_ms: avgWait
        }
    }

    return results
}

module.exports = {
    analyzeTraffic
}