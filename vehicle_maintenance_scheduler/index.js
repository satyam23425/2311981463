const runScheduler = require("./scheduler");

(async () => {
    try {
        const result = await runScheduler();
        console.log(result);
    } catch (e) {
        console.log("Error:", e.message);
    }
})();