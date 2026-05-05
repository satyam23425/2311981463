const axios = require("axios");

const LOG_API = "http://20.207.122.201/evaluation-service/logs";
const TOKEN = "PASTE_YOUR_ACCESS_TOKEN";

async function Log(stack, level, pkg, message) {
    try {
        await axios.post(
            LOG_API,
            {
                stack,
                level,
                package: pkg,
                message,
            },
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            }
        );
    } catch (err) {
        console.log("Log failed:", err.message);
    }
}

module.exports = Log;