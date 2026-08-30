const express = require("express");

const {
    createTrafficMetric,
    getTrafficMetrics,
    analyzeTrafficData
} = require("../controllers/trafficController")

const router = express.Router();

router.post("/", createTrafficMetric);
router.get("/", getTrafficMetrics);
router.post("/analyze", analyzeTrafficData)

module.exports = router;