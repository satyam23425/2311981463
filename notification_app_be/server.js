const express = require("express");
const runScheduler = require("../vehicle_maintenance_scheduler/scheduler");

const app = express();
app.use(express.json());

app.get("/schedule", async (req, res) => {
    try {
        const data = await runScheduler();
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});