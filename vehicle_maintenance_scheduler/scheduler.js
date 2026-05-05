const axios = require("axios");
const knapsack = require("./knapsack");
const Log = require("../logging_middleware/logger");

const DEPOT_API = "http://20.207.122.201/evaluation-service/depots";
const VEHICLE_API = "http://20.207.122.201/evaluation-service/vehicles";
const TOKEN = "PASTE_YOUR_ACCESS_TOKEN";

async function runScheduler() {
    try {
        await Log("backend", "info", "service", "Fetching depot & vehicle data");

        const [depotRes, vehicleRes] = await Promise.all([
            axios.get(DEPOT_API, {
                headers: { Authorization: `Bearer ${TOKEN}` },
            }),
            axios.get(VEHICLE_API, {
                headers: { Authorization: `Bearer ${TOKEN}` },
            }),
        ]);

        const depots = depotRes.data.depots;
        const vehicles = vehicleRes.data.vehicles;

        const tasks = vehicles.map(v => ({
            id: v.TaskID,
            duration: v.Duration,
            score: v.Impact,
        }));

        const results = [];

        for (const depot of depots) {
            const capacity = depot.MechanicHours;

            const selectedTasks = knapsack(tasks, capacity);

            const result = {
                depotId: depot.ID,
                selectedTasks,
                totalScore: selectedTasks.reduce((s, t) => s + t.score, 0),
                totalTime: selectedTasks.reduce((s, t) => s + t.duration, 0),
            };

            results.push(result);
        }

        await Log("backend", "info", "service", "Scheduling completed");

        return results;

    } catch (e) {
        await Log("backend", "error", "service", e.message);
        throw e;
    }
}

module.exports = runScheduler;