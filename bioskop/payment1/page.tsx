"use client";

import { useState } from "react";
import Link from "next/link";

export default function PemesananTiket() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [film, setFilm] = useState("");
  const [jumlah, setJumlah] = useState(1);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const hargaPerTiket = 50000;
  const totalHarga = jumlah * hargaPerTiket;

  const filmData: Record<string, string> = {
    "Star Wars Episode I":
      "https://m.media-amazon.com/images/M/MV5BODVhNGIxOGItYWNlMi00YTA0LWI3NTctZmQxZGUwZDEyZWI4XkEyXkFqcGc@._V1_.jpg",
    "Star Wars Episode II":
      "https://m.media-amazon.com/images/I/615R0q0JQmL.jpg",
    "Star Wars Episode III":
      "https://images-cdn.ubuy.co.id/63400044f988a970a42f9b69-star-wars-episode-iii-3-revenge-of-the.jpg",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!nama.trim()) newErrors.nama = "Nama tidak boleh kosong.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) newErrors.email = "Email harus dalam format yang benar.";
    if (!film) newErrors.film = "Silakan pilih film terlebih dahulu.";
    if (jumlah < 1 || jumlah > 10)
      newErrors.jumlah = "Jumlah tiket minimal 1 dan maksimal 10.";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(
        `Tiket berhasil dipesan!\n\nNama: ${nama}\nEmail: ${email}\nFilm: ${film}\nJumlah: ${jumlah}\nTotal: Rp ${totalHarga.toLocaleString(
          "id-ID"
        )}`
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* ===== Header ===== */}
      <header className="bg-gray-800 shadow-md p-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img
            src="https://static.thenounproject.com/png/95019-200.png"
            alt="Logo Bioskop"
            className="w-16 h-16"
          />
          <h1 className="text-xl font-bold text-red-600">Bioskop Online</h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/bioskop/home"
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold"
          >
            Home
          </Link>
          <Link
            href="/bioskop/login"
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold"
          >
            Keluar
          </Link>
        </div>
      </header>

      {/* ===== Poster & Form ===== */}
      <main className="flex-grow flex flex-col md:flex-row items-center justify-center gap-10 p-6">
        {/* Poster Film di Kiri */}
        {film && (
          <div className="flex justify-center md:justify-start">
            <img
              src={filmData[film]}
              alt={film}
              className="w-[350px] h-[545px] object-cover rounded-2xl shadow-2xl"
            />
          </div>
        )}

        {/* Form Pemesanan di Kanan */}
        <div className="bg-gray-800 shadow-2xl rounded-2xl p-8 w-[90%] max-w-lg">
          <h2 className="text-2xl font-semibold text-center mb-6 text-white">
            Pemesanan Tiket 🎟️
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Nama */}
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Nama
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama anda"
                className="w-full border border-gray-300 rounded-lg p-2 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              {errors.nama && <p className="text-red-400 text-sm mt-1">{errors.nama}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email anda"
                className="w-full border border-gray-300 rounded-lg p-2 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Pilihan Film */}
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Pilihan Film
              </label>
              <select
                value={film}
                onChange={(e) => setFilm(e.target.value)}
                className={`w-full border border-gray-300 rounded-lg p-2 bg-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400 ${
                  film === "" ? "text-white" : "text-white"
                }`}
              >
                <option value="" disabled hidden>
                  Pilih film
                </option>
                <option value="Star Wars Episode I">
                  Star Wars Episode I: The Phantom Menace
                </option>
                <option value="Star Wars Episode II">
                  Star Wars Episode II: Attack of the Clones
                </option>
                <option value="Star Wars Episode III">
                  Star Wars Episode III: Revenge of the Sith
                </option>
              </select>
              {errors.film && <p className="text-red-400 text-sm mt-1">{errors.film}</p>}
            </div>

            {/* Jumlah Tiket */}
            <div>
              <label className="block text-sm font-medium text-white mb-1">
                Jumlah Tiket
              </label>
              <input
                type="number"
                value={jumlah}
                onChange={(e) => setJumlah(Number(e.target.value))}
                placeholder="Masukkan jumlah tiket"
                className="w-full border border-gray-300 rounded-lg p-2 bg-gray-900 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
              {errors.jumlah && (
                <p className="text-red-400 text-sm mt-1">{errors.jumlah}</p>
              )}
            </div>

            {/* Preview Harga */}
            <div className="bg-gray-700 p-3 rounded-lg text-center text-yellow-400 font-semibold">
              Total Harga: Rp{" "}
              {isNaN(totalHarga) ? 0 : totalHarga.toLocaleString("id-ID")}
            </div>

            {/* Tombol Pesan */}
            <button
              type="submit"
              className="bg-red-500 text-white font-semibold py-2 rounded-lg hover:bg-red-600 transition"
            >
              Pesan
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
