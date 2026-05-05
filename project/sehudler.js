const axios = require("axios");
const knapsack = require("./knapsack");
const Log = require("./logger");

const DEPOT_API = "http://20.207.122.201/evaluation-service/depots";
const VEHICLE_API = "http://20.207.122.201/evaluation-service/vehicles";
const TOKEN = process.env.TOKEN || "";
const mockDepots = [
    { ID: "D1", MechanicHours: 10 },
    { ID: "D2", MechanicHours: 8 }
];

const mockVehicles = [
    { TaskID: "T1", Duration: 4, Impact: 10 },
    { TaskID: "T2", Duration: 6, Impact: 12 },
    { TaskID: "T3", Duration: 3, Impact: 8 },
    { TaskID: "T4", Duration: 5, Impact: 9 }
];

async function fetchData() {
    try {
        if (!TOKEN) throw new Error("No token");

        const headers = { Authorization: `Bearer ${TOKEN}` };

        const [d, v] = await Promise.all([
            axios.get(DEPOT_API, { headers }),
            axios.get(VEHICLE_API, { headers })
        ]);

        return {
            depots: d.data.depots,
            vehicles: v.data.vehicles
        };
    } catch (e) {
        await Log("backend", "warn", "service", "Using mock data");
        return {
            depots: mockDepots,
            vehicles: mockVehicles
        };
    }
}

async function runScheduler() {
    await Log("backend", "info", "service", "Scheduler started");

    const { depots, vehicles } = await fetchData();

    const tasks = vehicles.map(v => ({
        id: v.TaskID,
        duration: v.Duration,
        score: v.Impact
    }));

    const result = [];

    for (const depot of depots) {
        const selected = knapsack(tasks, depot.MechanicHours);

        result.push({
            depotId: depot.ID,
            selectedTasks: selected,
            totalScore: selected.reduce((s, t) => s + t.score, 0),
            totalTime: selected.reduce((s, t) => s + t.duration, 0)
        });
    }

    await Log("backend", "info", "service", "Scheduler completed");

    return result;
}

module.exports = runScheduler;