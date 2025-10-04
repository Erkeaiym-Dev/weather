import axios from "axios";

const APi_KEY ="4843bedcf86771a701f416cdde808577";
const BASE_URL  ="https://api.openweathermap.org/data/2.5";

const weatherApi = axios.create({
    baseURL: BASE_URL,
    params: {
        appId : APi_KEY,
        units : "metric",
        lang : "ru"
    }
})

export default weatherApi;