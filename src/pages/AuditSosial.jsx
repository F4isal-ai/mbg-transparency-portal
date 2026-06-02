import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ComplaintForm from "../components/ComplainForm";
import ComplaintHistory from "../components/ComplainHistory";

const AuditSosial = () => {
  const [complaints, setComplaints] =
    useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "complaints"
        )
      ) || [];

    setComplaints(saved);
  }, []);

  const addComplaint = (
    newComplaint
  ) => {
    const updated = [
      newComplaint,
      ...complaints,
    ];

    setComplaints(updated);

    localStorage.setItem(
      "complaints",
      JSON.stringify(updated)
    );
  };

  const waiting =
    complaints.filter(
      (c) =>
        c.status === "Menunggu"
    ).length;

  const process =
    complaints.filter(
      (c) =>
        c.status === "Diproses"
    ).length;

  const done =
    complaints.filter(
      (c) =>
        c.status === "Selesai"
    ).length;

  return (
    <div className="flex bg-[#07111F] min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <Header />

        {/* HERO */}
        <div className="mb-8">

          <p className="text-cyan-400 uppercase tracking-[5px] text-sm">
            MBG SOCIAL AUDIT
          </p>

          <h1 className="text-4xl font-black text-white">
            Cyber Complaint
            Center
          </h1>

          <p className="text-slate-400 mt-2">
            Sistem audit sosial
            transparansi MBG
            berbasis laporan
            masyarakat.
          </p>
        </div>

        {/* STATUS */}
        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-[28px] p-6">
            <p className="text-yellow-400">
              MENUNGGU
            </p>

            <h2 className="text-4xl text-white font-black mt-2">
              {waiting}
            </h2>
          </div>

          <div className="bg-orange-500/10 border border-orange-500/20 rounded-[28px] p-6">
            <p className="text-orange-400">
              DIPROSES
            </p>

            <h2 className="text-4xl text-white font-black mt-2">
              {process}
            </h2>
          </div>

          <div className="bg-green-500/10 border border-green-500/20 rounded-[28px] p-6">
            <p className="text-green-400">
              SELESAI
            </p>

            <h2 className="text-4xl text-white font-black mt-2">
              {done}
            </h2>
          </div>

        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-6">

          <ComplaintForm
            onAddComplaint={
              addComplaint
            }
          />

          <ComplaintHistory
            complaints={complaints}
            setComplaints={setComplaints}
          />

        </div>

      </main>
    </div>
  );
};

export default AuditSosial;