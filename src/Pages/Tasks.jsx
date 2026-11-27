
function Tasks() {
  const tasks = [
    { title: "Complete startup registration", status: "Pending" },
    { title: "Upload business documents", status: "In Progress" },
    { title: "Review investor proposals", status: "Completed" },
    { title: "Schedule investor meeting", status: "Pending" }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Tasks & Activities</h1>
      <p className="text-gray-500 mb-6">
        Manage your funding activities.
      </p>

      <div className="space-y-4">
        {tasks.map((task, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow flex justify-between items-center"
          >
            <h3 className="font-semibold">{task.title}</h3>

            <span className="text-blue-600 font-medium">
              {task.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;
