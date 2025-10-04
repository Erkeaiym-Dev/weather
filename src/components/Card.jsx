import React, { useEffect } from "react";
import {Card as AntCard, Typography, Space, Divider, Input} from "antd";
import { WiThermometer, WiHumidity, WiStrongWind, WiCloud } from "react-icons/wi";
import useGetWeather from "../api/useGetWeather.jsx";
import "./Card.css";

const { Title, Text } = Typography;

const Card = () => {
    const { action, data } = useGetWeather();

    useEffect(() => {
        action.getWeather("Bishkek");
    }, []);

    const handleInputChange = (e) =>{
        action.getWeather(e.target.value)
    }

    const weather = data.data;

    return (
        <AntCard
            className="weather-card"
            bordered
            hoverable
            style={{ width: 350, borderRadius: "16px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}
        >

            <Input
            onChange={handleInputChange}
            />
            <Divider/>
            {weather ? (
                <Space direction="vertical" style={{ width: "100%", textAlign: "center" }}>
                    <Title level={3}>{weather.name}, {weather.sys?.country}</Title>

                    <Title level={2}>
                        <WiThermometer size={36} style={{ color: "#ff4d4f" }} /> {weather.main?.temp}°C
                    </Title>

                    <Text type="secondary" style={{ fontSize: "16px" }}>
                        {weather.weather?.[0]?.description}
                    </Text>

                    <Divider />

                    <Space size="large" align="center" style={{ justifyContent: "space-around", width: "100%" }}>
                        <div>
                            <WiHumidity size={28} style={{ color: "#1890ff" }} />
                            <Text>Влажность: {weather.main?.humidity}%</Text>
                        </div>
                        <div>
                            <WiStrongWind size={28} style={{ color: "#52c41a" }} />
                            <Text>Ветер: {weather.wind?.speed} м/с</Text>
                        </div>
                        <div>
                            <WiCloud size={28} style={{ color: "#722ed1" }} />
                            <Text>Облачность: {weather.clouds?.all}%</Text>
                        </div>
                    </Space>
                </Space>
            ) : (
                <Text>Загрузка...</Text>
            )}
        </AntCard>
    );
};

export default Card;