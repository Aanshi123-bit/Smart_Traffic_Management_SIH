const express = require("express");

const router = express.Router();

// Stores the latest simulation state
let simulationState = {
  vehicles: [],
  signals: {
    North: "RED",
    East: "RED",
    South: "RED",
    West: "RED",
  },
  activeRoad: "north",
  signalPhase: "GREEN",
  signalTime: 10,
  greenTime: 10,
  timestamp: Date.now(),
};

// GET latest simulation state
router.get("/state", (req, res) => {
  res.json({
    success: true,
    data: simulationState,
  });
});

// POST new simulation state
router.post("/state", (req, res) => {
  simulationState = {
    ...simulationState,
    ...req.body,
    timestamp: Date.now(),
  };

  res.json({
    success: true,
    data: simulationState,
  });
});

module.exports = router;