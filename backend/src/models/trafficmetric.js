const mongoose = require("mongoose");

const trafficMetricSchema = new mongoose.Schema(
    {
        road: {
            type: String,
            required: true,
            enum: ["north", "south", "east", "west"]
        },

        vehicleCount: {
            type: Number,
            required: true,
            min: 0
        },

        density: {
            type: Number,
            required: true,
            min: 0,
            max: 1
        },

        queueLength: {
            type: Number,
            required: true,
            min: 0
        },

        waitingTime: {
            type: Number,
            required: true,
            min: 0
        },

        priorityScore: {
            type: Number,
            required: true,
            min: 0,
            max: 1
        },

        trafficClass: {
            type: String,
            required: true,
            enum: ["LOW", "MEDIUM", "HIGH", "SEVERE"]
        }
    },
    {
        timestamps: true
    }
);

const trafficmetricModel= mongoose.model("TrafficMetric", trafficMetricSchema);
module.exports = trafficmetricModel