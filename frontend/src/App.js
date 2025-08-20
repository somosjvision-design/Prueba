import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Layout from "./components/Layout/Layout";
import Dashboard from "./pages/Dashboard";
import Program from "./pages/Program";
import Tasks from "./pages/Tasks";
import Reports from "./pages/Reports";
import Inspections from "./pages/Inspections";
import Documents from "./pages/Documents";
import Plans from "./pages/Plans";
import BIM from "./pages/BIM";
import Photos from "./pages/Photos";
import Directory from "./pages/Directory";
import Meetings from "./pages/Meetings";
import Accounts from "./pages/Accounts";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/program" element={<Program />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/inspections" element={<Inspections />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/bim" element={<BIM />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/meetings" element={<Meetings />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
        <Toaster />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
