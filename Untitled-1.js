import React from "react";

// ----------------------------
// Reusable Components
// ----------------------------

// Button Component
function Button({ text, color = "white", background = "blue", onClick }) {
  const style = {
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    background,
    color,
    cursor: "pointer",
    marginTop: "10px",
  };
  return (
    <button style={style} onClick={onClick}>
      {text}
    </button>
  );
}

// Input Component
function Input({ placeholder, width = "250px" }) {
  const style = {
    padding: "10px",
    width,
    borderRadius: "5px",
    border: "1px solid gray",
    marginTop: "10px",
  };
  return <input style={style} placeholder={placeholder} />;
}

// Card Component
function Card({ title, children, background = "#f4f4f4" }) {
  const style = {
    background,
    padding: "20px",
    borderRadius: "10px",
    margin: "20px 0",
  };
  return (
    <div style={style}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

// ----------------------------
// Pages
// ----------------------------

// Home Page
function Home() {
  return (
    <Card title="Home Page" background="#d7e9ff">
      <Input placeholder="Enter your name" />
      <Button text="Submit" background="green" />
    </Card>
  );
}

// About Page
function About() {
  return (
    <Card title="About Page" background="#ffd7ef">
      <p>This is a reusable card component.</p>
      <Button text="Know More" background="purple" />
    </Card>
  );
}

// ----------------------------
// Main App Component
// ----------------------------
function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Reusable Component Demo</h2>

      <Home />
      <About />
    </div>
  );
}

export default App;