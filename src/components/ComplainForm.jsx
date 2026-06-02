import { useState } from "react";

const ComplaintForm = ({
  onAddComplaint,
}) => {
  const [preview, setPreview] =
    useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const complaint = {
      pelapor:
        form.nama.value,

      lokasi:
        form.lokasi.value,

      kategori:
        form.kategori.value,

      deskripsi:
        form.deskripsi.value,

      status:
        "Menunggu",

      foto: preview,

      createdAt:
      new Date().toLocaleString()
    };

    onAddComplaint(
      complaint
    );

    form.reset();
    setPreview(null);
  };

  const handleFile = (
  e
) => {
  const file =
    e.target.files[0];

  if (file) {
    const reader =
      new FileReader();

    reader.onloadend =
      () => {
        setPreview(
          reader.result
        );
      };

    reader.readAsDataURL(
      file
    );
  }
};

  return (
    <div className="bg-white/5 border border-cyan-500/20 rounded-[30px] p-7 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Form Pengaduan
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
        className="space-y-5"
      >

        <input
          name="nama"
          placeholder="Nama Pelapor"
          required
          className="w-full bg-white/5 border border-cyan-500/20 rounded-2xl p-4 text-white outline-none"
        />

        <input
          name="lokasi"
          placeholder="Lokasi"
          required
          className="w-full bg-white/5 border border-cyan-500/20 rounded-2xl p-4 text-white outline-none"
        />

        <select
          name="kategori"
          className="w-full bg-[#132033] border border-cyan-500/20 rounded-2xl p-4 text-white outline-none"
        >
          <option className="bg-[#132033] text-white">
            Keterlambatan Distribusi
          </option>

          <option className="bg-[#132033] text-white">
            Makanan Tidak Layak
          </option>

          <option className="bg-[#132033] text-white">
            Dapur Fiktif
          </option>
        </select>

        <input
          type="file"
          onChange={
            handleFile
          }
          className="text-slate-300"
        />

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="rounded-2xl h-48 w-full object-cover border border-cyan-500/20"
          />
        )}

        <textarea
          rows="5"
          name="deskripsi"
          placeholder="Deskripsi masalah..."
          required
          className="w-full bg-white/5 border border-cyan-500/20 rounded-2xl p-4 text-white outline-none"
        />

        <button className="w-full bg-cyan-500 hover:bg-cyan-400 transition py-4 rounded-2xl font-bold text-black">
          Kirim Pengaduan
        </button>

      </form>
    </div>
  );
};

export default ComplaintForm;