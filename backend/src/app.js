const express = require("express")
const app = express()
const cors = require("cors")
const trafficRoutes = require("./routes/trafficRoutes");


app.use(cors())
app.use(express.json())

app.use("/api/traffic", trafficRoutes);
app.get("/",(req,res)=>{
    res.json({
        message : "api is working"
    })
})

module.exports = app