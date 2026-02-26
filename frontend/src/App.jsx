import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Items from "./pages/Items";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/items"
        element={
          <ProtectedRoute>
            <Items />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;