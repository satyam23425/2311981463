const axios = require("axios");

const API = "http://20.207.122.201/evaluation-service/notifications";
const TOKEN = ""; 
const weights = {
    placement: 3,
    result: 2,
    event: 1
};

function calculatePriority(notification) {
    const typeWeight = weights[notification.Type.toLowerCase()] || 0;

    const time = new Date(notification.Timestamp).getTime();

    return typeWeight * 1000000000 + time; 
   
}

async function getTopNotifications() {
    try {
        const res = await axios.get(API, {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            }
        });

        const notifications = res.data.notifications;

        notifications.sort((a, b) => 
            calculatePriority(b) - calculatePriority(a)
        );

        const top10 = notifications.slice(0, 10);

        console.log("TOP 10 NOTIFICATIONS:");
        console.log(top10);

    } catch (e) {
        console.log("ERROR:", e.response?.data || e.message);
    }
}

getTopNotifications();