import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import api from "../services/api";
import { Brain, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function ViewReport() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/files/${id}`);
        setData(data);
      } catch (err) {
        console.error(err);
      }
    })();
  }, [id]);

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  const uploadTime = new Date(data.file.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-xl shadow max-w-3xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-6">
          <FileText className="text-blue-600" />
          <h1 className="text-2xl font-bold">{data.file.originalName}</h1>
        </div>
        <p className="text-gray-500 text-sm mb-4">Uploaded on {uploadTime}</p>
        <a href={data.file.url} target="_blank" className="text-blue-600 underline mb-6 block">
          Open Report PDF
        </a>

        {data.ai ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Brain className="text-blue-600" /> AI Summary
              </h2>
              <p className="text-gray-700 mt-2">{data.ai.summary}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Roman Urdu Summary</h2>
              <p className="text-gray-700 mt-2">{data.ai.romanUrduSummary}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Questions for Doctor</h2>
              <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
                {data.ai.questionsForDoctor?.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <p>No AI analysis found yet.</p>
        )}
      </motion.div>
    </Layout>
  );
}
