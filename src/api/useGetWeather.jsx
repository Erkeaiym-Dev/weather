import {useState} from "react";
import weatherApi from "./Axios.js";

const UseGetWeather = () => {
    const [data,setData] = useState([])

    const getWeather = async (name) => {
        const response = await weatherApi.get("/weather", {
            params: {
                q:name
            }
        })

        setData(response.data)

        console.log(response)
    }


    return {
        action: {getWeather},
        data: {data}
    }
};

export default UseGetWeather;