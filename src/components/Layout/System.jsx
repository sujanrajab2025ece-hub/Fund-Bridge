
import { useState } from "react";

function System() {

  const [role, setRole] = useState("Founder");

  const appName =
    import.meta.env.VITE_APP_NAME || "Fund Bridge";

  return (
    <div className="bg-blue-700 text-white p-6 rounded-xl shadow-md">

      <div className="flex flex-col md:flex-row justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold">
            Welcome to {appName}!
          </h1>

          <p className="text-blue-100 mt-2">
            Connect your startup with the right investors.
          </p>

          <p className="mt-3">
            Your Role: <b>{role}</b>
          </p>
        </div>

        <div className="flex flex-col gap-3">

          <span className="bg-green-500 px-3 py-2 rounded-lg text-sm">
            ● System Operational
          </span>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="p-2 rounded-lg text-gray-900"
          >
            <option value="Founder">Founder</option>
            <option value="Investor">Investor</option>
          </select>

        </div>

      </div>

    </div>
  );
}

export default System;
