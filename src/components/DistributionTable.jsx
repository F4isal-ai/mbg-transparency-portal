const data = [
  {
    sekolah: "SDN 01 Malang",
    kota: "Malang",
    penerima: 850,
    status: "Aktif",
  },

  {
    sekolah: "SMPN 08 Surabaya",
    kota: "Surabaya",
    penerima: 1200,
    status: "Diproses",
  },

  {
    sekolah: "SMAN 05 Jakarta",
    kota: "Jakarta",
    penerima: 1500,
    status: "Selesai",
  },
];

const statusColor = (
  status
) => {
  if (status === "Aktif")
    return "bg-green-500/20 text-green-400";

  if (status === "Diproses")
    return "bg-yellow-500/20 text-yellow-400";

  return "bg-cyan-500/20 text-cyan-400";
};

const DistributionTable = () => {
  return (
    <div className="bg-white/5 border border-cyan-500/20 rounded-[30px] p-6 overflow-hidden">

      <div className="mb-5">
        <p className="text-cyan-400 uppercase text-sm tracking-[4px]">
          Latest Data
        </p>

        <h2 className="text-2xl font-bold text-white">
          Distribusi Terbaru
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">

          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="pb-4">
                Sekolah
              </th>

              <th className="pb-4">
                Kota
              </th>

              <th className="pb-4">
                Penerima
              </th>

              <th className="pb-4">
                Status
              </th>
            </tr>
          </thead>

          <tbody>

            {data.map(
              (item, index) => (
                <tr
                  key={index}
                  className="border-b border-slate-800"
                >

                  <td className="py-5 text-white">
                    {item.sekolah}
                  </td>

                  <td className="text-slate-300">
                    {item.kota}
                  </td>

                  <td className="text-cyan-400">
                    {item.penerima}
                  </td>

                  <td>
                    <span
                      className={`px-4 py-2 rounded-full text-sm ${statusColor(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>

                </tr>
              )
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DistributionTable;