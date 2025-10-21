import React, { useState } from "react";
import Layout from "../components/Layout";
import FileUploadBox from "../components/FileUploadBox";
import api from "../services/api";
import { motion } from "framer-motion";

export default function UploadReport() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const uploadFile = async () => {
    if (!file) return setMsg("Please select a file.");
    const formData = new FormData();
    formData.append("file", file);
    try {
      setLoading(true);
      const { data } = await api.post("/files/upload", formData);
      setMsg("✅ Report uploaded successfully!");
      console.log(data);
    } catch {
      setMsg("❌ Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <motion.div
        className="max-w-lg mx-auto space-y-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <FileUploadBox onUpload={setFile} loading={loading} />
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={uploadFile}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          {loading ? "Uploading..." : "Upload Report"}
        </motion.button>
        {msg && <p className="text-center text-gray-700">{msg}</p>}
      </motion.div>
    </Layout>
  );
}
