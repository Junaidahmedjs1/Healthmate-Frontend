import { motion } from "framer-motion";

export default function StatsCard({ icon, label, value }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6 flex items-center gap-4"
    >
      <div className="bg-blue-100 text-blue-700 p-3 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </motion.div>
  );
}
