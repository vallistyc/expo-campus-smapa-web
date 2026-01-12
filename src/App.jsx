import { useState } from "react";
import "./App.css";
import qrImage from "./assets/qrcode.png";
import igIcon from "./assets/ig.png";
import tiktokIcon from "./assets/tiktok.png";
import profileImage from "./assets/author.jpg";
import logoExpo from "./assets/logoexpo.png";

const API_URL =
  "https://script.google.com/macros/s/AKfycbzgwROUSYrHmpDooEueT7_I8mNZ7m1XzfyvTVsmlH5RzS-OkbwbhUcRK__mKAWm0DkP/exec";

function App() {
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [hasil, setHasil] = useState(null);
  const [loading, setLoading] = useState(false);

  const normalize = (text) =>
    text.trim().toUpperCase().replace(/\s+/g, " ");

  const daftarKelas = [
    "XII-F1","XII-F2","XII-F3","XII-F4","XII-F5",
    "XII-F6","XII-F7","XII-F8","XII-F9",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nama || !kelas) {
      alert("Nama dan kelas wajib diisi");
      return;
    }
    setLoading(true);
    setHasil(null);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          nama: normalize(nama),
          kelas: normalize(kelas),
        }),
      });
      const result = await response.json();
      setHasil(result);
    } catch {
      setHasil({ status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setNama("");
    setKelas("");
    setHasil(null);
  };

  return (
    <div className="app-wrapper">
      {!hasil && (
        <div className="card card-input">

          {/* ===== LOGO ===== */}
          <div className="logo-wrapper">
            <img src={logoExpo} alt="Logo Expo Campus 2026" />
          </div>

          <h1>PENGUMUMAN PEMBAGIAN KELAS KONSENTRASI EXPO CAMPUS 2026</h1>
          <p className="subtitle">Masukkan Nama Lengkap dan Kelas.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                placeholder="Nama Lengkap"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Kelas</label>
              <select value={kelas} onChange={(e) => setKelas(e.target.value)}>
                <option value="">Pilih Kelas</option>
                {daftarKelas.map((kls) => (
                  <option key={kls} value={kls}>{kls}</option>
                ))}
              </select>
            </div>

            <div className="button-footer-wrapper">
              <button className="btn-primary" type="submit">
                {loading ? "Memproses..." : "LIHAT HASIL SELEKSI"}
              </button>

              <div className="footer-group">
                <div className="footer-top">Website ini dibuat oleh:</div>
                <div className="footer-main">
                  <div className="footer-left">
                    <span className="footer-name">Vall FV UNAIR 25</span>
                    <div className="footer-icons">
                      <a href="https://www.instagram.com/vall.ruid/">
                        <img src={igIcon} alt="Instagram" className="icon" />
                      </a>
                      <a href="https://www.tiktok.com/@valldoblel">
                        <img src={tiktokIcon} alt="TikTok" className="icon" />
                      </a>
                    </div>
                  </div>
                  <div className="footer-right">
                    <img src={profileImage} alt="Author" className="profile-pic" />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}

      {hasil?.status === "found" && (
        <div className="card card-result">
          <div className="result-header">
            <h1>
              SELAMAT! ANDA DINYATAKAN LULUS DI KELAS KONSENTRASI {hasil.rumpun}!
            </h1>
          </div>

          <div className="result-content">
            <div className="result-text">
              <h2>{hasil.nama}</h2>
              <p className="label">Anda Berada di Kelas Konsentrasi:</p>
              <p className="value">{hasil.rumpun}</p>
              <p className="label">Asal Kelas Anda:</p>
              <p className="value">{hasil.kelas}</p>
            </div>

            <div className="result-qr">
              <img src={qrImage} alt="QR Code" />
              <p>*info lebih lanjut</p>
            </div>
          </div>

          <button className="btn-back" onClick={resetForm}>
            KEMBALI
          </button>
        </div>
      )}

      {hasil?.status === "not_found" && (
        <div className="card card-input">
          <h2>DATA TIDAK DITEMUKAN</h2>
          <p>Pastikan nama dan kelas sesuai data pendaftaran.</p>
          <button className="btn-back" onClick={resetForm}>KEMBALI</button>
        </div>
      )}

      {hasil?.status === "error" && (
        <div className="card card-input">
          <h2>Terjadi Kesalahan Sistem</h2>
          <p>Silakan coba beberapa saat lagi.</p>
          <button className="btn-back" onClick={resetForm}>KEMBALI</button>
        </div>
      )}
    </div>
  );
}

export default App;
