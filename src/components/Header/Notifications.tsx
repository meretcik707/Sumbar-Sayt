import { useState } from 'react';
import { FaRegBell } from 'react-icons/fa'; // Jaňjagyz icony
import { useNavigate } from 'react-router-dom';

function Notifications() {
  const navigate = useNavigate();
  const [isHover, setIsHover] = useState(false);

  return (
    <div 
      onClick={() => navigate('/notifications')} // Basanyňda şu sahypa gider
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{ 
        cursor: "pointer", 
        display: "flex", 
        alignItems: "center",
        padding: "0 10px",
        transition: "all 0.3s ease",
        position: "relative" // Eger üstüne gyzyl nokat goýmak isleseňiz gerek bolar
      }}
    >
      <FaRegBell 
        size={26} 
        style={{ 
          color: isHover ? "#be2617" : "white", 
          transition: "color 0.3s ease" 
        }} 
      />
      
      {/* Isleseňiz: Täze bildiriş bar diýen ýaly kiçijik gyzyl nokat */}
      <span style={{
        position: "absolute",
        top: "2px",
        right: "12px",
        width: "8px",
        height: "8px",
        backgroundColor: "#be2617",
        borderRadius: "50%",
        display: "block"
      }}></span>
    </div>
  );
}

export default Notifications;