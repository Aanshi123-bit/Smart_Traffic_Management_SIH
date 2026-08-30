const express = require("express");

const {
    createTrafficMetric,
    getTrafficMetrics,
    analyzeTrafficData,
    getSignalHistory
} = require("../controllers/trafficController")

const router = express.Router();

router.post("/", createTrafficMetric);
router.get("/", getTrafficMetrics);
router.post("/analyze", analyzeTrafficData)
router.get("/signals", getSignalHistory)

module.exports = router;