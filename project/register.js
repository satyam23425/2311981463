const axios = require("axios");

const REGISTER_API = "http://20.207.122.201/evaluation-service/register";

async function register() {
    try {
        const res = await axios.post(REGISTER_API, {
            email: "satyam1463be23@chitkarauniversity.edu.in", 
            name: "Satyam Pandit",
            mobileNo: "7876857581", 
            githubUsername: "satyam23425",
            rollNo: "23119814633", 
            accessCode: "EXfvDp"
        });

        console.log("REGISTER SUCCESS");
        console.log("clientID:", res.data.clientID);
        console.log("clientSecret:", res.data.clientSecret);

    } catch (e) {
        console.log("ERROR:", e.response?.data || e.message);
    }
}

register();