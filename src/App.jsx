import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import AuthContext from "./contexts/AuthContext";
import LeadContextProvider from "./contexts/LeadContextProvider";
import Login from "./components/Login";
import LeadForm from "./components/LeadForm";
import LeadListTable from "./components/LeadListTable";
import PrivateRoute from "./Routes/PrivateRoute";

const App = () => {
  ("App component rendered");

  return (
    <AuthContext>
      <LeadContextProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes - Login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route
              path="/leadform"
              element={
                <PrivateRoute>
                  <LeadForm />
                </PrivateRoute>
              }
            />
            <Route
              path="/leadlist"
              element={
                <PrivateRoute>
                  <LeadListTable />
                </PrivateRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </LeadContextProvider>
    </AuthContext>
  );
};

export default App;
