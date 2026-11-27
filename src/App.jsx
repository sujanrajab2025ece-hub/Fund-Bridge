
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import SideBar from "./components/Layout/SideBar";

import Dashboard from "./Pages/Dashboard";
import Startups from "./Pages/Startups";
import Investors from "./Pages/Investors";
import FundingRequests from "./Pages/FundingRequests";
import Tasks from "./Pages/Tasks";
import Settings from "./Pages/Settings";
import Profile from "./Pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">

        <Navbar />

        <div className="flex">

          <div className="hidden md:block">
            <SideBar />
          </div>

          <main className="flex-1 min-w-0 p-5 md:p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/startups" element={<Startups />} />
              <Route path="/investors" element={<Investors />} />
              <Route path="/funding-requests" element={<FundingRequests />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
