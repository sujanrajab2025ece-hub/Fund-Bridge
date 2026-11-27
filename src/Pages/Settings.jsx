
function Settings() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Settings</h1>
      <p className="text-gray-500 mb-6">
        Manage your Fund Bridge preferences.
      </p>

      <div className="bg-white p-6 rounded-xl shadow space-y-5">

        <div>
          <h3 className="font-bold">Account Settings</h3>
          <p className="text-gray-500">
            Manage your account information.
          </p>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold">Notifications</h3>
          <p className="text-gray-500">
            Manage funding and investor notifications.
          </p>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold">Privacy</h3>
          <p className="text-gray-500">
            Manage your account privacy preferences.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Settings;
