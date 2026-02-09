import React, { useState } from "react";

const Home = () => {
  const [color, setColor] = useState("red");

  return (
    <div className="d-flex flex-column align-items-center mt-5">
      <div className="traffic-box">
        <div
          className={`light red ${color === "red" ? "active" : ""}`}
          onClick={() => setColor("red")}
        />
        <div
          className={`light yellow ${color === "yellow" ? "active" : ""}`}
          onClick={() => setColor("yellow")}
        />
        <div
          className={`light green ${color === "green" ? "active" : ""}`}
          onClick={() => setColor("green")}
        />
      </div>
    </div>
  );
};

export default Home;
