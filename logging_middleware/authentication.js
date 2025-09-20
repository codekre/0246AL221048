const axios=require("axios")

// authentication
const url="http://20.244.56.144/evaluation-service/auth";


const creden={
    email: "aiml202254@global.org.in",
    name: "Purushottam Singh Bagri",
    rollNo: "0246Al221048",
    accessCode: "Mxvfxa",
    clientId:"456fb22a-fb55-47e9-8294-7e0e1363108c",
    clientSecret:"VRshjFZKUtMawrXn"
};

axios.post(url,creden)
.then(response=>{
    console.log("auth done");
    console.log("Full Response:", JSON.stringify(response.data, null, 2));
    console.log("Token Type:", response.data.token_type);
    console.log("Expires In:", response.data.expires_in);
    console.log("access token:",response.data.access_token);
});