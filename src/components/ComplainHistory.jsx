import {
  isAdmin,
  isPetugas,
} from "../utils/auth";

const statusColor = (
  status
) => {
  if (status === "Menunggu")
    return "bg-yellow-500/20 text-yellow-400";

  if (status === "Diproses")
    return "bg-orange-500/20 text-orange-400";

  return "bg-green-500/20 text-green-400";
};

const ComplaintHistory = ({
  complaints,
  setComplaints,
}) => {

  const admin = isAdmin();
  const petugas = isPetugas();

  const updateStatus = (
    index,
    newStatus
  ) => {

    const updated = [
      ...complaints,
    ];

    updated[index].status =
      newStatus;

    setComplaints(updated);

    localStorage.setItem(
      "complaints",
      JSON.stringify(updated)
    );
  };

  const deleteComplaint = (
    index
  ) => {

    const confirmDelete =
      window.confirm(
        "Yakin ingin menghapus laporan ini?"
      );

    if (!confirmDelete)
      return;

    const updated =
      complaints.filter(
        (_, i) =>
          i !== index
      );

    setComplaints(updated);

    localStorage.setItem(
      "complaints",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="bg-white/5 border border-cyan-500/20 rounded-[30px] p-7">

      <h2 className="text-2xl font-bold text-white mb-5">
        Riwayat Pengaduan
      </h2>

      {complaints.length ===
      0 ? (

        <div className="text-center py-12">

          <div className="text-5xl mb-4">
            📭
          </div>

          <h3 className="text-white text-xl font-bold">
            Belum Ada Pengaduan
          </h3>

          <p className="text-slate-400 mt-2">
            Pengaduan masyarakat
            akan muncul di sini
          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {complaints.map(
            (
              item,
              index
            ) => (

              <div
                key={index}
                className="bg-cyan-500/5 border border-cyan-500/20 rounded-3xl p-5"
              >

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:justify-between gap-3 mb-3">

                  <div>

                    <h3 className="text-white font-bold text-lg">
                      {item.pelapor}
                    </h3>

                    <p className="text-slate-400">
                      {item.lokasi}
                    </p>

                    {item.createdAt && (
                      <p className="text-cyan-400 text-sm mt-1">
                        {item.createdAt}
                      </p>
                    )}

                  </div>

                  <span
                    className={`px-4 py-2 rounded-full text-sm h-fit ${statusColor(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>

                </div>

                {/* KATEGORI */}
                {item.kategori && (
                  <div className="inline-block bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm mb-3">
                    {item.kategori}
                  </div>
                )}

                {/* DESKRIPSI */}
                <p className="text-slate-300 mb-4">
                  {item.deskripsi}
                </p>

                {/* ACTION */}
                <div className="flex flex-wrap gap-3 mb-4">

                  {(admin ||
                    petugas) &&
                    item.status ===
                      "Menunggu" && (

                    <button
                      onClick={() =>
                        updateStatus(
                          index,
                          "Diproses"
                        )
                      }
                      className="bg-yellow-500/20 text-yellow-400 px-4 py-2 rounded-xl hover:bg-yellow-500/30 transition"
                    >
                      Proses
                    </button>

                  )}

                  {(admin ||
                    petugas) &&
                    item.status ===
                      "Diproses" && (

                    <button
                      onClick={() =>
                        updateStatus(
                          index,
                          "Selesai"
                        )
                      }
                      className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl hover:bg-green-500/30 transition"
                    >
                      Selesaikan
                    </button>

                  )}

                  {admin && (

                    <button
                      onClick={() =>
                        deleteComplaint(
                          index
                        )
                      }
                      className="bg-red-500/20 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/30 transition"
                    >
                      Hapus
                    </button>

                  )}

                </div>

                {/* FOTO */}
                {item.foto && (

                  <img
                    src={item.foto}
                    alt="Bukti Pengaduan"
                    className="rounded-2xl h-40 object-cover w-full"
                  />

                )}

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
};

export default ComplaintHistory;