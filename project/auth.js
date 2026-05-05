const axios = require("axios");

const AUTH_API = "http://20.207.122.201/evaluation-service/auth";

async function getToken() {
    try {
        const res = await axios.post(AUTH_API, {
           email: "satyam1463.be23@chitkarauniversity.edu.in", 
            name: "Satyam Pandit",
            rollNo: "2311981463",
            accessCode: "EXfvDp",
            clientID: "",
            clientSecret: ""
        });

        console.log("TOKEN GENERATED");
        console.log("ACCESS TOKEN:\n", res.data.access_token);

    } catch (e) {
        console.log("ERROR:", e.response?.data || e.message);
    }
}

getToken();