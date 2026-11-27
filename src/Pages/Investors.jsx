
function Investors() {
  const investors = [
    {
      name: "Arun Kumar",
      type: "Angel Investor",
      interest: "Technology",
      amount: "₹25 Lakhs"
    },
    {
      name: "Priya Sharma",
      type: "Venture Capitalist",
      interest: "Healthcare",
      amount: "₹50 Lakhs"
    },
    {
      name: "Rahul Mehta",
      type: "Private Investor",
      interest: "Agriculture",
      amount: "₹15 Lakhs"
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Investors</h1>
      <p className="text-gray-500 mb-6">
        Find investors for your startup.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {investors.map((investor, index) => (
          <div key={index} className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-xl font-bold">{investor.name}</h2>
            <p className="text-blue-600 mt-2">{investor.type}</p>
            <p className="mt-3">
              Interested in: {investor.interest}
            </p>
            <p className="mt-2">
              Investment Range: <b>{investor.amount}</b>
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-4">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Investors;
