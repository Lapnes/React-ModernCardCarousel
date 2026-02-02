import React from 'react';
import CardCarousel from './component/CardCarousel';

// --- DATA CUSTOM (Untuk Cara No. 2) ---
// Kita buat data dummy ceritanya tentang "Divisi Gaming"
const gamingSquadData = [
  {
    id: 101,
    name: "Rex 'Viper'",
    desc: "Team Captain",
    // Gambar Nuansa Merah/Gaming
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80", 
    coverImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80",
    detail: "Rex memimpin strategi tim dalam turnamen kompetitif dan mengatur jadwal latihan harian.",
    members: [
      { name: "Jett", role: "Duelist", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&h=100&q=80" },
      { name: "Sage", role: "Support", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  },
  {
    id: 102,
    name: "Alex 'Shadow'",
    desc: "Sniper Specialist",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1000&q=80",
    detail: "Alex memiliki akurasi jarak jauh terbaik dan bertugas mengamankan area belakang.",
    members: [
      { name: "Omen", role: "Controller", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  },
  {
    id: 103,
    name: "Luna 'Pixel'",
    desc: "Streamer & Content",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=1000&q=80",
    detail: "Luna mengelola branding tim dan melakukan live stream rutin untuk fans.",
    members: [
      { name: "Editor 1", role: "Video Editor", image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80" },
      { name: "Mod", role: "Moderator", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  },
  {
    id: 104,
    name: "Chen 'Glitch'",
    desc: "Tech Support",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    detail: "Chen memastikan semua hardware dan jaringan berjalan lancar saat turnamen.",
    members: []
  },
  {
    id: 105,
    name: "Sarah 'Nova'",
    desc: "Analyst",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80",
    detail: "Menganalisis gameplay lawan dan menyiapkan strategi counter.",
    members: [
      { name: "Bot", role: "AI Assistant", image: "https://images.unsplash.com/photo-1531297461136-82ae56a2b898?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  }
];

export default function App() {
  return (
    <div className="bg-zinc-950 min-h-screen text-white pb-20">
      
      {/* HEADER UTAMA */}
      <div className="pt-10 mb-10 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
          Card Carousel Demo
        </h1>
        <p className="text-zinc-400 mt-2">Menampilkan 3 cara penggunaan komponen</p>
      </div>






      {/* --- CARA 1: DEFAULT (STATIC FALLBACK) --- */}
      {/* Tidak oper props apa-apa, akan pakai data bawaan di dalam component */}
      <section className="">
          <CardCarousel />                                                      {/* Component*/}
      </section>


      {/* --- CARA 2: PAKAI PROPS (CUSTOM DATA DARI ARRAY) --- */}
      {/* Kita oper variabel 'gamingSquadData' ke props 'data' */}
      <section className="">
      
          <h2 className="px-4 text-2xl font-bold">2. Custom Props Data</h2>
          <p className="px-4 text-zinc-500 mb-8">
            Data diambil dari variabel array di parent (App.jsx). Cocok untuk data statis yang berbeda-beda tiap halaman.
            <br/>(Tema: Gaming Squad)
          </p>


          <CardCarousel data={gamingSquadData} autoPlayInterval={4000} />       {/* Component*/}

      </section>


      {/* --- CARA 3: PAKAI API / JSON FILE --- */}
      {/* Kita oper URL string ke props 'dataUrl' */}
      <section className="">
          <h2 className=" px-4 text-2xl font-bold mb-2">3. Fetch from API / JSON</h2>
          <p className="px-4 text-zinc-500 mb-8">
            Komponen akan melakukan fetch data secara otomatis dari file <b>public/team-data.json</b>.
          </p>


          <CardCarousel dataUrl="/team-data.json" />                            {/* Component*/}

      </section>

    </div>
  )
}