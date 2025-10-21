import React from "react";
import Sidebar from "./Sidebar";

/**
 * Layout: places a fixed sidebar and centers content area.
 * Use like: <Layout>...page content...</Layout>
 */
export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 md:ml-64 p-6 flex justify-center bg-gray-50">
        <div className="w-full max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
