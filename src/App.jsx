import React from "react";
import Counter from "./components/Counter";
import HiddenComponent from "./components/HiddenComponent";
import HoverCard from "./components/HoverCard";
import InputChange from "./components/InputChange";

const App = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        padding: "48px 16px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "40px",
      }}
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <Counter />
      </div>

      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <HiddenComponent />
      </div>

      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <HoverCard />
      </div>

      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <InputChange />
      </div>
    </div>
  );
};

export default App;