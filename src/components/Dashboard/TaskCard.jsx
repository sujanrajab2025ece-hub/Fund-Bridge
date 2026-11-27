
import { Clock, CheckCircle } from "lucide-react";

function TaskCard({ title, description, status, date }) {

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border hover:shadow-md transition">

      <div className="flex justify-between items-center">

        <h3 className="font-bold text-lg text-gray-800">
          {title}
        </h3>

        {status === "Completed" ? (
          <CheckCircle className="text-green-600" />
        ) : (
          <Clock className="text-orange-500" />
        )}

      </div>

      <p className="text-gray-500 mt-3">
        {description}
      </p>

      <div className="flex justify-between items-center mt-5">

        <span className={`text-sm font-medium ${
          status === "Completed"
            ? "text-green-600"
            : "text-orange-600"
        }`}>
          {status}
        </span>

        <span className="text-sm text-gray-400">
          {date}
        </span>

      </div>

    </div>
  );
}

export default TaskCard;
