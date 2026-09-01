const TrafficMetric = require("../models/TrafficMetric");
const {
    analyzeTraffic
} = require("../services/trafficAnalysis")
const SignalHistory = require("../models/signalhistory")
const {
    optimizeSignal
} = require("../services/signalOptimization")

const createTrafficMetric = async (req, res) => {
    try {
        const trafficMetric = await TrafficMetric.create(req.body);

        res.status(201).json({
            success: true,
            message: "Traffic metric created successfully",
            data: trafficMetric
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getTrafficMetrics = async (req, res) => {
    try {
        const trafficMetrics = await TrafficMetric.aggregate([
        {
            $sort: { createdAt: -1 }
        },
        {
            $group: {
                _id: "$road",
                latestMetric: { $first: "$$ROOT" }
            }
        },
        {
            $replaceRoot: {
                newRoot: "$latestMetric"
            }
        }
    ])

        res.status(200).json({
            success: true,
            data: trafficMetrics
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const analyzeTrafficData = async (req, res) => {
    try {
        const roadsData = req.body

        const currentTime = Date.now()

        const trafficData = analyzeTraffic(
            roadsData,
            currentTime
        )

        const signalData = optimizeSignal(
            trafficData
        )

        const savedTrafficMetrics = []

        for (const [road, data] of Object.entries(trafficData)) {

            const trafficMetric =
                await TrafficMetric.create({
                    road,
                    vehicleCount: data.vehicle_count,
                    density: data.density,
                    queueLength: data.queue_length_m,
                    waitingTime: data.avg_waiting_time_ms,
                    priorityScore: data.priority_score,
                    trafficClass: data.traffic_class
                })

            savedTrafficMetrics.push(trafficMetric)
        }

        let savedSignal = null

        if (signalData) {
            savedSignal = await SignalHistory.create({
                greenRoad: signalData.selectedRoad,
                greenTime: signalData.greenTime,
                priority: signalData.priorityScore
            })
        }

        res.status(200).json({
            success: true,
            traffic: trafficData,
            signal: signalData
        })
        
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

const getSignalHistory = async (req, res) => {
  try {
    const signalHistory = await SignalHistory.find()
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      data: signalHistory
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

module.exports = {
    createTrafficMetric,
    getTrafficMetrics,
    analyzeTrafficData,
    getSignalHistory
}