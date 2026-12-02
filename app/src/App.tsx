import { Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { GuestRoute } from "./routes/GuestRoute";

import DashBoard from "./pages/Dashboard";
import Books from "./pages/Books";
import Loans from "./pages/Loans";
import Authors from "./pages/Authors";
import Users from "./pages/Users";
import { AuthProvider } from "./context/AuthContext";
import Home from "./components/layout/Home";
import { Login } from "./components/layout/Login";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashBoard />} />
            <Route path="books" element={<Books />} />
            <Route path="loans" element={<Loans />} />
            <Route path="authors" element={<Authors />} />
            <Route path="users" element={<Users />} />
          </Route>

          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          ></Route>
          {/* <Route path="/auth/callback" element={<AuthCallback />}></Route> */}
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
