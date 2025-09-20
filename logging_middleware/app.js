const axios = require("axios");

// for registration
async function register() {
    const Rurl = "http://20.244.56.144/evaluation-service/register";

    const Rdata = {
        email: "aiml202254@global.org.in",
        name: "Purushottam Singh Bagri",
        mobileNo: "7067023457",
        githubUsername: "codekre",
        rollNo: "0246Al221048",
        accessCode: "Mxvfxa"
    };

    try {
        const res = await axios.post(Rurl, Rdata);
        console.log("Register Done");
        console.log(res.data);

        return {
            clientID: res.data.clientID,
            clientSecret: res.data.clientSecret
        };

    } catch (err) {
        console.error("Registration failed:", err.response?.data || err.message);
        throw err;
    }
}


register()
    .then(res => console.log("Client info:", res))
    .catch(err => console.error("Error in registration"));


    