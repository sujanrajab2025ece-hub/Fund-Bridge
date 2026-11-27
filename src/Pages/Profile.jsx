
function Profile() {
  return (
    <div>
      <h1 className="text-2xl font-bold">My Profile</h1>
      <p className="text-gray-500 mb-6">
        Manage your personal information.
      </p>

      <div className="bg-white p-6 rounded-xl shadow max-w-2xl">

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Account Type
          </label>
          <select className="w-full border rounded-lg p-3">
            <option>Founder</option>
            <option>Investor</option>
          </select>
        </div>

        <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
          Save Profile
        </button>

      </div>
    </div>
  );
}

export default Profile;
