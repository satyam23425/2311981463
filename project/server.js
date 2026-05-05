const express = require("express");
const runScheduler = require("./scheduler");

const app = express();

app.get("/schedule", async (req, res) => {
    try {
        const data = await runScheduler();
        res.json(data);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});