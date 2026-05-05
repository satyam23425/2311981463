const axios = require("axios");

const LOG_API = "http://20.207.122.201/evaluation-service/logs";
const TOKEN = process.env.TOKEN || ""; 

async function Log(stack, level, pkg, message) {
    try {
        if (!TOKEN) {
            console.log(`[${level}] ${pkg}: ${message}`);
            return;
        }

        await axios.post(
            LOG_API,
            { stack, level, package: pkg, message },
            { headers: { Authorization: `Bearer ${TOKEN}` } }
        );
    } catch (e) {
        console.log("Log fallback:", message);
    }
}

module.exports = Log;