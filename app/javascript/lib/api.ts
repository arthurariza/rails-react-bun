import axios from "axios";

export default axios.create({
    headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": document.querySelector('[name=csrf-token]').content,
    },
    baseURL: "http://localhost:3000/api/v1",
});