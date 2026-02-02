import React, { useState, useEffect } from "react";
import "./CardCarousel.css";

// --- 1. DEFAULT STATIC DATA (Fallback jika tidak ada Props atau API Error) --- //AI GEN Placeholder DATA
const defaultData = [
  {
    id: 1,
    name: "Emily Kim",
    desc: "Web Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    detail: "Emily bertanggung jawab atas antarmuka pengguna (UI) dan pengalaman pengguna (UX). Spesialis dalam desain minimalis dan interaktif.",
    members: [
      { name: "Sarah", role: "UI Assistant", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" },
      { name: "David", role: "Icon Artist", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  },
  {
    id: 2,
    name: "Michael Steward",
    desc: "App Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    detail: "Michael adalah lead developer untuk aplikasi mobile (iOS & Android). Ahli dalam React Native dan Swift.",
    members: [
      { name: "Jason", role: "React Native Dev", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80" },
      { name: "Alex", role: "QA Tester", image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    desc: "UX Specialist",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
    coverImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
    detail: "Emma melakukan riset pengguna mendalam untuk memastikan produk mudah digunakan oleh berbagai kalangan usia.",
    members: [
      { name: "Linda", role: "Researcher", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80" },
      { name: "Tom", role: "Data Analyst", image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=100&h=100&q=80" },
      { name: "Jessica", role: "Interviewer", image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=100&h=100&q=80" }
    ]
  },
];

// --- 2. KOMPONEN UTAMA (Flexible Props) ---
const CardCarousel = ({ 
  data: propData,   // Opsi 1: Data langsung dari Parent
  dataUrl,          // Opsi 2: URL API
  autoPlayInterval = 3000 // Set Interval (ms)
}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);

  // --- LOGIC DATA Switcher ---
  useEffect(() => {
    const initData = async () => {
      setLoading(true);

      // PRIORITAS 1: Jika ada Props Data, pakai itu
      if (propData && propData.length > 0) {
        setData(propData);
        setLoading(false);
        return;
      }

      // PRIORITAS 2: Jika ada URL API, fetch data
      if (dataUrl) {
        try {
          const res = await fetch(dataUrl);
          if (!res.ok) throw new Error("Gagal mengambil data dari API");
          const jsonData = await res.json();
          setData(jsonData);
        } catch (err) {
          console.error("API Error, menggunakan default data:", err);
          // Fallback ke default data jika API error
          setData(defaultData);
        } finally {
          setLoading(false);
        }
        return;
      }

      // PRIORITAS 3: Default / Static Data
      setData(defaultData);
      setLoading(false);
    };

    initData();
  }, [propData, dataUrl]);

  // Reset member selection ketika ganti kartu utama (fix dari masalah: klo liat info card -> keluar -> lihat card lagi -> info member auto kebuka)
  useEffect(() => {
    setSelectedMember(null);
  }, [selectedCard]);

  // Logic Auto Play
  useEffect(() => {
    // STOP AutoPlay on {Loading || sedang buka popup || data kosong}
    if (loading || selectedCard || data.length === 0) return;

    const autoPlay = setInterval(() => {
      setActive((prev) => (prev + 1) % data.length);
    }, autoPlayInterval);

    return () => clearInterval(autoPlay);
  }, [data.length, selectedCard, loading, autoPlayInterval]);

  // NextPrev Handler
  const handleNext = () => setActive((prev) => (prev + 1) % data.length);
  const handlePrev = () => setActive((prev) => (prev - 1 + data.length) % data.length);

  const getOffset = (index, active, length) => {
    let offset = index - active;
    if (offset > length / 2) offset -= length;
    else if (offset < -length / 2) offset += length;
    return offset;
  };

  const handleCardClick = (index, item) => {
    if (active !== index) {
      setActive(index);
    } else {
      setSelectedCard(item);
    }
  };



  // {/*--- RENDER COMPONENT ---*/}

  if (loading) {
    return <div className="text-white text-center mt-10">Loading...</div>;
  }

  if (data.length === 0) {
    return <div className="text-white text-center mt-10">No data available.</div>;
  }

  return (
    <div className="carousel-body">
      <div className="carousel-container">
        {data.map((item, index) => {
          const offset = getOffset(index, active, data.length);
          const absOffset = Math.abs(offset);
          let styles = {};

          if (offset === 0) {
            styles = { transform: "translateX(0) scale(1)", zIndex: 99, opacity: 1, filter: "blur(0px)", visibility: "visible", cursor: "zoom-in" };
          } else if (absOffset === 1) {
            styles = { transform: `translateX(${offset * 60}%) scale(0.8)`, zIndex: 90, opacity: 0.8, filter: "blur(1px)", visibility: "visible", cursor: "pointer" };
          } else if (absOffset === 2) {
            styles = { transform: `translateX(${offset * 50}%) scale(0.6)`, zIndex: 80, opacity: 0.5, filter: "blur(2px)", visibility: "visible", cursor: "pointer" };
          } else {
            styles = { transform: `translateX(${offset * 40}%) scale(0.4)`, zIndex: 70, opacity: 0, visibility: "hidden", transition: "none" };
          }

          return (
            <div key={item.id} className="card-item" style={styles} onClick={() => handleCardClick(index, item)}>
              <img src={item.image} alt={item.name} className="card-img" />
              <div className="card-info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="nav-buttons">
        <button onClick={handlePrev}>&lt;</button>
        <button onClick={handleNext}>&gt;</button>
      </div>

      {/* --- POPUP (MODEL) --- */}
      {selectedCard && (
        <div className="model-overlay" onClick={() => setSelectedCard(null)}>
          <div className="model-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>×</button>
            
            <div className="model-header">
              <img src={selectedCard.coverImage || selectedCard.image} alt={selectedCard.name} className="model-img" />
              <div className="model-title">
                <h2>{selectedCard.name}</h2>
         {/*{   <span className="badge">{selectedCard.desc}</span>}     */} {/*Uncomment untuk menampilkan  Badge*/}
              </div>
            </div>
            
            <div className="model-body">
              <h3>About Role</h3>
              <p>{selectedCard.detail}</p>
              
              {selectedCard.members && selectedCard.members.length > 0 && (
                <>
                  <h3>Team Members</h3>
                  <p className="hint-text">Click avatar to see details</p>
                  
                  <div className="team-grid">
                    {selectedCard.members.map((member, i) => (
                      <img 
                        key={i} 
                        src={member.image} 
                        alt={member.name} 
                        className={`member-avatar ${selectedMember === member ? 'active-avatar' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMember(selectedMember === member ? null : member);
                        }} 
                      />
                    ))}
                  </div>
                </>
              )}

              {selectedMember && (
                <div className="member-detail-box">
                  <div className="member-text">
                    <h4>{selectedMember.name}</h4>
                    <p>{selectedMember.role}</p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardCarousel;