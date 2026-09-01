const express = require("express");
const cors = require("cors");

const app = express();

const trafficRoutes = require("./routes/trafficRoutes");
const simulationRoutes = require("./routes/simulationRoutes");

app.use(cors());
app.use(express.json());


// ================================
// TRAFFIC API
// ================================

app.use("/api/traffic", trafficRoutes);


// ================================
// SIMULATION API
// ================================

app.use("/api/simulation", simulationRoutes);


// ================================
// ROOT
// ================================

app.get("/", (req, res) => {
  res.json({
    message: "api is working",
  });
});


module.exports = app;