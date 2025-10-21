import { FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function ReportCard({ file }) {
  const formattedDate = new Date(file.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <FileText className="text-blue-600 h-5 w-5" />
          <h3 className="font-semibold">{file.originalName}</h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Uploaded on {formattedDate}
        </p>
      </div>
      <Link
        to={`/report/${file._id}`}
        className="text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        View Report
      </Link>
    </div>
  );
}
