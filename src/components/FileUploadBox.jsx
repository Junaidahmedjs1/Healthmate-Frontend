import React, { useState } from "react";
import { UploadCloud } from "lucide-react";
import { motion } from "framer-motion";

export default function FileUploadBox({ onUpload, loading }) {
  const [selected, setSelected] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    setSelected(file);
    onUpload(file);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="border-2 border-dashed border-blue-300 rounded-xl bg-white p-10 flex flex-col items-center justify-center hover:border-blue-500 transition"
    >
      <UploadCloud className="h-12 w-12 text-blue-600 mb-3" />
      <p className="text-gray-700 font-medium mb-3">
        {selected ? selected.name : "Select or drop your report here"}
      </p>
      <label className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        <input type="file" onChange={handleFile} className="hidden" />
        Choose File
      </label>
      {loading && <p className="text-blue-600 mt-3 animate-pulse">Uploading...</p>}
    </motion.div>
  );
}
