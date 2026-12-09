import axios from "axios"

const API = axios.create({
    baseURL:"https://classwork-grlb.vercel.app"
})
export default API;