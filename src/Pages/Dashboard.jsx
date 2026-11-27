
import System from "../components/Layout/System";
import TaskCard from "../components/Dashboard/TaskCard";

function Dashboard() {
  const tasks = [
    {
      title: "Complete Startup Profile",
      description: "Add your company details and business information.",
      status: "Pending",
      date: "Today"
    },
    {
      title: "Explore Investors",
      description: "Find investors interested in your industry.",
      status: "In Progress",
      date: "Today"
    },
    {
      title: "Submit Funding Request",
      description: "Complete your startup funding application.",
      status: "Completed",
      date: "Yesterday"
    }
  ];

  return (
    <div>
      <System />

      <h2 className="text-2xl font-bold mt-8 mb-5">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Total Startups</p>
          <h2 className="text-3xl font-bold text-blue-600">12</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Investors Connected</p>
          <h2 className="text-3xl font-bold text-green-600">28</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p className="text-gray-500">Funding Requests</p>
          <h2 className="text-3xl font-bold text-orange-500">5</h2>
        </div>
      </div>

      <h2 className="text-xl font-bold mt-8 mb-5">
        Recent Activities
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {tasks.map((task, index) => (
          <TaskCard key={index} {...task} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
