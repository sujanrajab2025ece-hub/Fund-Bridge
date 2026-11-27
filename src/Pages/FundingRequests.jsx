
function FundingRequests() {
  const requests = [
    {
      startup: "TechNova",
      amount: "₹50 Lakhs",
      purpose: "Product Development",
      status: "Pending"
    },
    {
      startup: "GreenLife",
      amount: "₹30 Lakhs",
      purpose: "Business Expansion",
      status: "Approved"
    },
    {
      startup: "AgroTech",
      amount: "₹20 Lakhs",
      purpose: "Marketing",
      status: "Rejected"
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Funding Requests</h1>
      <p className="text-gray-500 mb-6">
        Track startup funding applications.
      </p>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Startup</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Purpose</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request, index) => (
              <tr key={index} className="border-t">
                <td className="p-4">{request.startup}</td>
                <td className="p-4">{request.amount}</td>
                <td className="p-4">{request.purpose}</td>
                <td className="p-4 font-medium">{request.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FundingRequests;
