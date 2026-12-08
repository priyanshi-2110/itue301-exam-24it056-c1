
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import BookParcel from "./pages/BookParcel";
import MyParcels from "./pages/MyParcels";

const AgentPanel = lazy(() => import("./pages/AgentPanel"));

function Layout() {
  const { token, role, logout } = useAuth();

  return (
    <BrowserRouter>
      {token && (
        <nav>
          <Link to="/book">Book Parcel</Link> |{" "}
          <Link to="/my-parcels">My Parcels</Link>
          {role === "agent" && <> | <Link to="/agent">Agent Panel</Link></>}
          {" | "}
          <button onClick={logout}>Logout</button>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/book" element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <BookParcel />
          </ProtectedRoute>
        } />
        <Route path="/my-parcels" element={
          <ProtectedRoute allowedRoles={["customer"]}>
            <MyParcels />
          </ProtectedRoute>
        } />
        <Route path="/agent" element={
          <ProtectedRoute allowedRoles={["agent"]}>
            <Suspense fallback={<p>Loading Agent Panel...</p>}>
              <AgentPanel />
            </Suspense>
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Layout />
    </AuthProvider>
  );
}
