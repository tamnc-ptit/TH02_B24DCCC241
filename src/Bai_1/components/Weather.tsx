import React, { useState } from "react";
import axios from "axios";

const Weather: React.FC = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState<any>(null);

  const fetchWeather = async () => {
    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      setData(res.data);
    } catch (err) {
      alert("Không tìm thấy thành phố!");
    }
  };

  return (
    <div>
      <h2>Ứng dụng thời tiết</h2>
      <input
        type="text"
        value={city}
        placeholder="Nhập tên thành phố..."
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Xem thời tiết</button>

      {data && (
        <div style={{ marginTop: "20px" }}>
          <h3>{city}</h3>
          <p>Nhiệt độ: {data.current_condition[0].temp_C}°C</p>
          <p>Tình trạng: {data.current_condition[0].weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
};

export default Weather;
