const mongoose = require("mongoose");

const signalHistorySchema = new mongoose.Schema(
    {
        greenRoad: {
            type: String,
            required: true,
            enum: ["north", "south", "east", "west"]
        },

        greenTime: {
            type: Number,
            required: true,
            min: 10,
            max: 60
        },

        priority: {
            type: Number,
            required: true,
            min: 0,
            max: 1
        }
    },
    {
        timestamps: true
    }
);

 const signalhistoryModel = mongoose.model("SignalHistory", signalHistorySchema);
 module.exports = signalhistoryModel