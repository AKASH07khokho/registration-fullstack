import axios from "axios";

async function registerUser() {
    try {
        const response = await
        axios.post("http://127.0.0.1:5000/api/register", {
            username: "akash",
            password: "12345"
        });
        console.log(response.data);
    } catch (err) {
        console.error(err);
    }
}