import { t } from "i18next";
import { useState } from "react";

// KATEGORIÝA MAGLUMATLARY - Diňe şu ýeri üýtgetseň ýeterlik
const categories = [
  { 
    id: 1, 
    name: t("monitor"), 
    sub: [t("monitors"), t("monitorm_mounts")] 
  },
  { 
    id: 2, 
    name: t("computer"), 
    sub: [t("laptops"), t("desktops"), t("gaming_pc")] 
  },
  { 
    id: 3, 
    name: t("accessories"), 
    sub: [t("mouse"), t("keyboard"), t("headphones")] 
  },
  { 
    id: 4, 
    name: t("networking"), 
    sub: [t("routers"), t("switches"), t("cables")] 
  },
  { 
    id: 5, 
    name: t("printers"), 
    sub: [t("laser_printers"), t("inkjet_printers"), t("scanners")] 
  }
];

function Sidebar() {
  const [activeSub, setActiveSub] = useState(null);
  const [headerHover, setHeaderHover] = useState(false);

  return (
    <div className="w-80 mt-5 shadow-lg bg-white" style={{
      position: "relative",
      border: "1px solid #333", // Garamtyl border
      borderRadius: "8px",
      overflow: "visible"
    }}>

      {/* ALL PRODUCTS BAŞLYGY */}
      <div
        onMouseEnter={() => setHeaderHover(true)}
        onMouseLeave={() => setHeaderHover(false)}
        className="p-4 fw-bold text-white d-flex align-items-center transition-all"
        style={{
          backgroundColor: headerHover ? "#000" : "#be2617", // Gyzyl -> Gara
          cursor: "pointer",
          borderBottom: "2px solid #333",
          borderTopLeftRadius: "6px",
          borderTopRightRadius: "6px",
          transition: "0.3s ease"
        }}
      >
        <span className="me-3" style={{ fontSize: "18px" }}>&#9776;</span>
        <a className="text-white text-decoration-none" href="/">{t("all")}</a>
      </div>

      {/* KATEGORIÝALAR SANAWY */}
      <ul className="list-group list-group-flush" style={{ borderRadius: "0 0 8px 8px" }}>
        {categories.map((cat) => (
          <li
            key={cat.id} // Seniň isleýän ID-iň
            onMouseEnter={() => setActiveSub(cat.id)}
            onMouseLeave={() => setActiveSub(null)}
            className="list-group-item border-0 py-3 d-flex justify-content-between align-items-center"
            style={{
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "600",
              backgroundColor: "white", // Hemişe ak fon
              color: activeSub === cat.id ? "#be2617" : "#000", // Hover-da gyzyl bolýar
              borderBottom: "1px solid #eee",
              paddingLeft: "25px",
              transition: "0.2s ease"
            }}
          >
            {cat.name}
            <span style={{
              fontSize: "12px",
              opacity: 0.5,
              color: activeSub === cat.id ? "#be2617" : "#000"
            }}>&#10095;</span>

            {/* SAGDAN AKYP ÇYKÝAN SUB-CATEGORY (SAP KATEGORIÝA) */}
            {activeSub === cat.id && (
              <div
                style={{
                  position: "absolute",
                  left: "100%", // Edil gapdalyndan başlaýar
                  top: "-1px",
                  width: "280px",
                  minHeight: "101%", // Esasy menýu bilen deň boýda
                  backgroundColor: "white",
                  boxShadow: "10px 0 30px rgba(0,0,0,0.1)",
                  padding: "25px",
                  zIndex: 1000,
                  border: "2px solid #333", // Daşy garamtyl border
                  borderRadius: "0 8px 8px 0",
                  animation: "fadeIn 0.2s ease-out"
                }}
              >
                {/* Aşaky kategoriýanyň başlygy */}
                <h6 className="fw-bold mb-4 border-bottom pb-2" style={{ color: "#be2617" }}>
                  {cat.name}
                </h6>
                
                <div className="d-flex flex-column gap-3">
                  {cat.sub.map((subItem, index) => (
                    <div
                      key={index}
                      className="py-1"
                      style={{
                        color: "#444",
                        fontSize: "14px",
                        fontWeight: "500",
                        transition: "0.2s"
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.color = "#be2617")}
                      onMouseOut={(e) => (e.currentTarget.style.color = "#444")}
                    >
                      {subItem}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {/* Ýumşak peýda bolmak animasiýasy */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

export default Sidebar;