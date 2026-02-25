import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Items from "./pages/Items";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/items" element={<Items />} />
    </Routes>
  );
}

export default App;