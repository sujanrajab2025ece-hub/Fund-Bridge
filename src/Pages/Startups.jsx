
function Startups() {
  const startups = [
    {
      name: "TechNova",
      industry: "Technology",
      funding: "₹50 Lakhs",
      status: "Seeking Investment"
    },
    {
      name: "GreenLife",
      industry: "Healthcare",
      funding: "₹30 Lakhs",
      status: "Seeking Investment"
    },
    {
      name: "AgroTech",
      industry: "Agriculture",
      funding: "₹20 Lakhs",
      status: "Funded"
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Startups</h1>
          <p className="text-gray-500">
            Discover innovative startups.
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          + Add Startup
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {startups.map((startup, index) => (
          <div key={index} className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold">{startup.name}</h2>
            <p className="text-gray-500 mt-2">
              Industry: {startup.industry}
            </p>
            <p className="mt-3">
              Funding Required: <b>{startup.funding}</b>
            </p>
            <span className="inline-block mt-4 text-sm text-blue-600">
              {startup.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Startups;
