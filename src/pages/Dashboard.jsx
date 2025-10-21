import React, { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import StatsCard from "../components/StatsCard";
import ReportCard from "../components/ReportCard";
import { FileText, Activity, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/files");
        setFiles(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Dashboard Overview</h1>
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          <StatsCard icon={<FileText />} label="Total Reports" value={files.length} />
          <StatsCard icon={<Activity />} label="AI Analysed" value={files.filter(f => f.aiAnalyzed).length} />
          <StatsCard icon={<HeartPulse />} label="Avg Heart Rate" value="—" />
        </div>

        <h2 className="text-xl font-semibold mb-4 text-gray-700">Recent Reports</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {files.length ? (
            files.map(f => (
              <motion.div key={f._id} whileHover={{ scale: 1.03 }}>
                <ReportCard file={f} />
              </motion.div>
            ))
          ) : (
            <p className="text-gray-500">No reports uploaded yet.</p>
          )}
        </div>
      </motion.div>
    </Layout>
  );
}
