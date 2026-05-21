"use client";

import { useState, useEffect } from "react";

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc
} from "firebase/firestore";

import { db } from "@/lib/firebase";

const Modal = ({ isOpen, title, children, onClose }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        minWidth: "300px"
      }}>
        <h3>{title}</h3>
        {children}
        <br />
        <button onClick={onClose} style={{ marginTop: "10px" }}>
          Close
        </button>
      </div>
    </div>
  );
};


////////////////////////////////HOME//////////////////////////////


export default function Home() {
  const [message, setMessage] = useState("");
  const [activePage, setActivePage] = useState("dashboard");

  // 🔥 GLOBAL SHARED DATA (FIRESTORE CONTROLLED)
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [guests, setGuests] = useState([]);
  const [payments, setPayments] = useState([]);
  

 const [roomStock, setRoomStock] = useState({
  Standard: 10,
  Deluxe: 8,
  Suite: 6,
  Specialty: 6
});

  // 🏨 DEFAULT ROOMS (ONLY FOR INITIAL FIRESTORE SEED)
  const defaultRooms = [
    { name: "Standard Room 101", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 102", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 103", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 104", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 105", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 106", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 107", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 108", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 109", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { name: "Standard Room 110", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },

    { name: "Deluxe Room 201", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 202", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 203", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 204", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 205", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 206", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 207", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { name: "Deluxe Room 208", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },

    { name: "Suite 301", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { name: "Suite 302", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { name: "Suite 303", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { name: "Suite 304", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { name: "Suite 305", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { name: "Suite 306", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },

    { name: "Specialty Room 401", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { name: "Specialty Room 402", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { name: "Specialty Room 403", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { name: "Specialty Room 404", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { name: "Specialty Room 405", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { name: "Specialty Room 406", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 }
  ];

  useEffect(() => {
  const unsub = onSnapshot(collection(db, "rooms"), async (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // auto seed rooms if empty (first deploy only)
    if (data.length === 0) {
      for (let room of defaultRooms) {
        await addDoc(collection(db, "rooms"), room);
      }
    } else {
      setRooms(data);
    }
  });

  return () => unsub();
}, []);

useEffect(() => {
  const unsub = onSnapshot(collection(db, "reservations"), (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // ✅ SORT NEWEST FIRST
    data.sort((a, b) => {
      const aTime = a.createdAt?.seconds || 0;
      const bTime = b.createdAt?.seconds || 0;
      return bTime - aTime;
    });

    setReservations(data);
  });

  return () => unsub();
}, []);


useEffect(() => {
  const unsub = onSnapshot(collection(db, "guests"), (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // ✅ NEWEST CHECK-IN ON TOP
    data.sort((a, b) => {
      const aTime = a.createdAt?.seconds || 0;
      const bTime = b.createdAt?.seconds || 0;
      return bTime - aTime;
    });

    setGuests(data);
  });

  return () => unsub();
}, []);

useEffect(() => {
  const unsub = onSnapshot(collection(db, "payments"), (snapshot) => {
    setPayments(snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })));
  });

  return () => unsub();
}, []);

useEffect(() => {
  const handleResize = () => {
    const isMobile = window.innerWidth < 768;

    document.body.style.fontSize = isMobile ? "14px" : "16px";

    const sidebar = document.querySelector("[data-sidebar]");
    const main = document.querySelector("[data-main]");

    if (isMobile) {
      if (sidebar) {
        sidebar.style.position = "relative";
        sidebar.style.width = "100%";
        sidebar.style.minHeight = "auto";
      }
      if (main) {
        main.style.marginLeft = "0";
      }
    } else {
      if (sidebar) {
        sidebar.style.position = "fixed";
        sidebar.style.width = "220px";
      }
      if (main) {
        main.style.marginLeft = "220px";
      }
    }
  };

  handleResize();
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
  





  // LOGIN STATES
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [loginError, setLoginError] = useState("");


function handleLogin() {
  // DEFAULT ACCOUNT
  if (username === "admin" && password === "12345") {
    setIsLoggedIn(true);
    setLoginError("");
  } else {
    setLoginError("Invalid username or password!");
  }
}


// LOGIN PAGE
if (!isLoggedIn) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f6f1eb"
      }}
    >
      <div
        style={{
          width: "350px",
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}
      >
        <h1 style={{ color: "#8b6f5a" }}>
          🏨 Luxe Haven
        </h1>

        <p style={{ marginBottom: "20px", color: "#555" }}>
          Hotel Management System Login
        </p>

        <input
  type="text"
  placeholder="Username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    color: "#000",
    backgroundColor: "#fff",
    fontSize: "16px"
  }}
/>
       

        <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    color: "#000",
    backgroundColor: "#fff",
    fontSize: "16px"
  }}
/>

        {loginError && (
          <p style={{ color: "red", marginBottom: "10px" }}>
            {loginError}
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            background: "#6b8e23",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Login
        </button>

        
      </div>
    </div>
  );
}


  const navItems = ["dashboard", "rooms", "reservations", "guests", "payments"];

  function fetchMessage() {
    setMessage("Hotel Management System API Connected Successfully!");
  }

  const renderPage = () => {
  switch (activePage) {
    case "dashboard":
      return (
        <Dashboard
          rooms={rooms}
          reservations={reservations}
          guests={guests}
          payments={payments}
          setActivePage={setActivePage}
        />
      );

    case "rooms":
      return (
        <Rooms
  rooms={rooms}
  setRooms={setRooms}
  setReservations={setReservations}
  roomStock={roomStock}
/>
      );

    case "reservations":
      return (
        <Reservations
          reservations={reservations}
          setGuests={setGuests}
          setRooms={setRooms}
          setReservations={setReservations}
          rooms={rooms}
        />
      );

    case "guests":
      return (
        <Guests
  guests={guests}
  setGuests={setGuests}
  setPayments={setPayments}
  setRooms={setRooms}
  rooms={rooms}
  reservations={reservations}
/>
      );

    case "payments":
      return <Payments payments={payments} setPayments={setPayments} />;

    default:
      return <Dashboard />;
  }
};

  return (
  <div style={styles.layout}>
    {/* SIDEBAR */}
    <div style={styles.sidebar} data-sidebar>
      <h2 style={styles.sidebarTitle}>🏨 Luxe Haven</h2>

      {navItems.map((item) => (
        <div
          key={item}
          onClick={() => setActivePage(item)}
          style={{
            ...styles.sidebarItem,
            background: activePage === item ? "#6b8e23" : "transparent"
          }}
        >
          {item === "dashboard" && "📊 "}
          {item === "rooms" && "🛏 "}
          {item === "reservations" && "📅 "}
          {item === "guests" && "👤 "}
          {item === "payments" && "💰 "}

          {item.toUpperCase()}
        </div>
      ))}
    </div>

    {/* MAIN CONTENT */}
    
   <div style={styles.main} data-main>
      <nav style={styles.navbar}>
  <h1 style={{ fontWeight: "bold" }}>
    🏨 Luxe Haven Hotel & Resort
  </h1>

  <button
  onClick={() => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
  }}
  style={{
    padding: "8px 15px",
    background: "#b22222",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold"
  }}
>
  Logout
</button>
</nav>

      

      {renderPage()}
    </div>
  </div>
);
}

/////////////////// DASHBOARD  //////////////////////

const Dashboard = ({ rooms, reservations, guests, payments, setActivePage }) => {
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const availableRooms = rooms.filter(r => r.status === "Available").length;

  const stats = [
    { title: "🛏 Available Rooms", value: availableRooms, page: "rooms", color: "#006400" },
    { title: "📅 Reservations", value: reservations.length, page: "reservations", color: "#004080" },
    { title: "👤 Guests", value: guests.length, page: "guests", color: "#4B0082" },
    { title: "💰 Revenue", value: `₱${totalRevenue}`, page: "payments", color: "#B8860B" },
  ];

  return (
    <div style={styles.dashboard}>
      {stats.map((item, i) => (
        <div key={i} style={styles.card} onClick={() => setActivePage(item.page)}>
          <h3 style={styles.cardTitle}>{item.title}</h3>
          <p style={{ ...styles.cardNumber, color: item.color }}>{item.value}</p>
          <button
            style={{ ...styles.cardButton, background: item.color }}
            onClick={(e) => { e.stopPropagation(); setActivePage(item.page); }}
          >
            Open
          </button>
        </div>
      ))}
    </div>
  );
};



/////////////////////// ROOMS ///////////////////////

const Rooms = ({
  rooms,
  setRooms,
  setReservations,
  setRoomStock,
  roomStock,
  reservations = [] 
}) => {
  const typeColors = {
    Standard: "#006400",
    Deluxe: "#004080",
    Suite: "#4B0082",
    Specialty: "#B8860B"
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [guestName, setGuestName] = useState("");
  const [nights, setNights] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [selectedType, setSelectedType] = useState(null);

  // GROUP ROOMS
  const groupedRooms = rooms.reduce((acc, room) => {
    if (!acc[room.type]) acc[room.type] = [];
    acc[room.type].push(room);
    return acc;
  }, {});

  // OPEN BOOKING (FIXED SAFE CHECK)
  function openBooking(room) {
    if (roomStock?.[room.type] <= 0) {
      alert("⚠️ No available rooms for this type");
      return;
    }

    const isOccupied = reservations?.some(
      r => r.room === room.name && !r.checkedIn
    );

    if (isOccupied) {
      alert("⚠️ This room already has a reservation!");
      return;
    }

    setSelectedRoom(room);
    setModalOpen(true);
    setGuestName("");
    setNights(1);
    setPaymentMethod("Cash");
  }

  // TOGGLE ROOM STATUS
  function toggleOccupied(roomId) {
    setRooms(prev =>
      prev.map(room =>
        room.id === roomId
          ? {
              ...room,
              status: room.status === "Available" ? "Occupied" : "Available"
            }
          : room
      )
    );
  }

  // CONFIRM BOOKING
  async function confirmBooking() {
    if (!guestName || !selectedRoom) return;

    try {
      const newReservation = {
        room: selectedRoom.name,
        guest: guestName,
        nights,
        price: selectedRoom.price,
        paymentMethod,
        checkedIn: false,
        createdAt: new Date()
      };

      await addDoc(collection(db, "reservations"), newReservation);

      setRooms(prev =>
        prev.map(r =>
          r.id === selectedRoom.id
            ? {
                ...r,
                status: "Occupied",
                guest: guestName,
                nights
              }
            : r
        )
      );

      setModalOpen(false);
      setSelectedRoom(null);

      alert("🎉 Booking Successful!");
    } catch (err) {
      console.error(err);
      alert("Booking failed");
    }
  }

  return (
    <div style={{ padding: 20, color: "#222" }}>
      <h2>🛏 Rooms Management</h2>

      {/* MODAL (presentable same style as reservations) */}
      {modalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
          }}
        >
          <div
            style={{
              width: 350,
              background: "#fff",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
            }}
          >
            <h3>🏨 Book Room</h3>

            <p><b>Room:</b> {selectedRoom?.name}</p>

            <input
              placeholder="Guest Name"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 10,
                border: "1px solid #ccc",
                borderRadius: 6
              }}
            />

            <input
              type="number"
              min="1"
              value={nights}
              onChange={(e) => setNights(Number(e.target.value))}
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 10,
                border: "1px solid #ccc",
                borderRadius: 6
              }}
            />

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 15,
                borderRadius: 6
              }}
            >
              <option value="Cash">Cash</option>
              <option value="GCash">GCash</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>

            <button
              onClick={confirmBooking}
              style={{
                width: "100%",
                padding: 10,
                background: "#006400",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                fontWeight: "bold"
              }}
            >
              Confirm Booking
            </button>

            <button
  onClick={() => {
    setModalOpen(false);
    setSelectedRoom(null);
    setGuestName("");
    setNights(1);
    setPaymentMethod("Cash");
  }}
  style={{
    width: "100%",
    padding: 10,
    marginTop: 10,
    background: "#e53935",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontWeight: "bold",
    cursor: "pointer"
  }}
>
  Cancel
</button>


          </div>
        </div>
      )}

      {/* ROOM TYPES */}
      {!selectedType && (
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {Object.keys(groupedRooms).map((type, index) => (
            <div
              key={`${type}-${index}`}   // ✅ FIX DUPLICATE KEY ISSUE
              onClick={() => setSelectedType(type)}
              style={{
                width: 220,
                padding: 20,
                borderRadius: 12,
                background: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                borderTop: `5px solid ${typeColors[type]}`,
                cursor: "pointer",
                textAlign: "center"
              }}
            >
              <h3 style={{ color: typeColors[type] }}>{type}</h3>

              <p>
                {
                  rooms.filter(
                    r => r.type === type && r.status === "Available"
                  ).length
                }{" "}
                Available
              </p>
            </div>
          ))}
        </div>
      )}

      {/* ROOM LIST (FIXED UNIQUE KEYS) */}
      {selectedType &&
        groupedRooms[selectedType].map((room, index) => (
          <div
            key={`${room.id}-${room.name}-${index}`} // ✅ FIXED KEY PROBLEM
            style={{
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 15,
              marginBottom: 10,
              background: "#fff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
            }}
          >
            <b>{room.name}</b> - ₱{room.price}

            <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
              <button
                onClick={() => openBooking(room)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  background: "#2e7dff",
                  color: "#fff",
                  border: "none"
                }}
              >
                Book
              </button>

              <button
                onClick={() => toggleOccupied(room.id)}
                style={{
                  padding: "6px 10px",
                  borderRadius: 6,
                  background:
                    room.status === "Available" ? "#e53935" : "#2e7d32",
                  color: "#fff",
                  border: "none"
                }}
              >
                {room.status}
              </button>
            </div>
          </div>
        ))}
    </div>
  );
};

/////////////////////// RESERVATIONS ///////////////////////

const Reservations = ({
  reservations,
  setGuests,
  setRooms,
  setReservations
}) => {
  const [editModal, setEditModal] = useState(false);
  const [editReservation, setEditReservation] = useState(null);
  const [editRoom, setEditRoom] = useState("");
  const [editGuest, setEditGuest] = useState("");
  const [editNights, setEditNights] = useState(1);

  // ✏ UPDATE RESERVATION
  function saveUpdate() {
    if (!editReservation) return;

    const oldRoom = editReservation.room;

    setReservations(prev =>
      prev.map(r =>
        r.id === editReservation.id
          ? {
              ...r,
              guest: editGuest,
              nights: editNights,
              room: editRoom
            }
          : r
      )
    );

    setRooms(prev =>
      prev.map(room => {
        if (room.name === oldRoom) {
          return {
            ...room,
            guest: null,
            nights: 0,
            status: "Available"
          };
        }

        if (room.name === editRoom) {
          return {
            ...room,
            guest: editGuest,
            nights: editNights,
            status: "Occupied"
          };
        }

        return room;
      })
    );

    setEditModal(false);
    setEditReservation(null);
  }

  // 🏨 CHECK IN
  async function handleCheckIn(res) {
    if (res.checkedIn) return;

    try {
      const guestData = {
        id: Date.now(),
        name: res.guest,
        room: res.room,
        nights: res.nights,
        paymentMethod: res.paymentMethod,
        createdAt: new Date()
      };

      await addDoc(collection(db, "guests"), guestData);
      await deleteDoc(doc(db, "reservations", String(res.id)));

      setReservations(prev => prev.filter(r => r.id !== res.id));

      setRooms(prev =>
        prev.map(r =>
          r.name === res.room
            ? { ...r, status: "Occupied", guest: res.guest, nights: res.nights }
            : r
        )
      );

    } catch (err) {
      console.error(err);
      alert("Check-in failed");
    }
  }

  // 🗑 DELETE
  function handleDelete(res) {
    setReservations(prev => prev.filter(r => r.id !== res.id));

    setRooms(prev =>
      prev.map(room =>
        room.name === res.room
          ? { ...room, status: "Available", guest: null, nights: 0 }
          : room
      )
    );
  }

  return (
    <div style={{ padding: 20, color: "#222" }}>
      <h2>📅 Reservations</h2>

      {/* EMPTY STATE */}
      {reservations.length === 0 && (
        <p style={{ color: "#666" }}>No reservations yet.</p>
      )}

      {/* LIST */}
      {reservations.map(res => (
        <div
          key={res.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 15,
            marginBottom: 12,
            background: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
          }}
        >
          <b style={{ fontSize: 16 }}>{res.guest}</b>

          <div style={{ marginTop: 5 }}>
            Room: {res.room} | Nights: {res.nights} | Payment: {res.paymentMethod}
          </div>

          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <button
              style={{ ...btn, background: "#2e7dff" }}
              onClick={() => handleCheckIn(res)}
            >
              🏨 Check In
            </button>

            <button
              style={{ ...btn, background: "#ffb020" }}
              onClick={() => {
                setEditReservation(res);
                setEditGuest(res.guest);
                setEditRoom(res.room);
                setEditNights(res.nights);
                setEditModal(true);
              }}
            >
              ✏ Update
            </button>

            <button
              style={{ ...btn, background: "#e53935" }}
              onClick={() => handleDelete(res)}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}

      {/* ✅ MODAL (FIXED DESIGN - NOW VISIBLE) */}
      {editModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
          }}
        >
          <div
            style={{
              width: 350,
              background: "#fff",
              borderRadius: 12,
              padding: 20,
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
            }}
          >
            <h3 style={{ marginBottom: 15 }}>✏ Update Reservation</h3>

            <div style={{ marginBottom: 10, color: "#555" }}>
              <b>Room:</b> {editRoom}
            </div>

            <input
              value={editGuest}
              onChange={(e) => setEditGuest(e.target.value)}
              placeholder="Guest Name"
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 10,
                border: "1px solid #ccc",
                borderRadius: 6
              }}
            />

            <input
              type="number"
              min="1"
              value={editNights}
              onChange={(e) => setEditNights(Number(e.target.value))}
              style={{
                width: "100%",
                padding: 10,
                marginBottom: 15,
                border: "1px solid #ccc",
                borderRadius: 6
              }}
            />

            <button
              onClick={saveUpdate}
              style={{
                width: "100%",
                padding: 10,
                background: "#2e7dff",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Save Changes
            </button>

            <button
              onClick={() => setEditModal(false)}
              style={{
                width: "100%",
                marginTop: 8,
                padding: 10,
                background: "#e53935",
                color: "#fff",
                border: "none",
                borderRadius: 6,
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


/////////////////////// GUESTS ///////////////////////

const Guests = ({ guests, setGuests, setPayments, setRooms, rooms }) => {

  // 💰 CHECKOUT
  async function checkout(g) {
    const room = rooms.find(r => r.name === g.room);
    if (!room) return;

    const total = g.nights * room.price;

    const newPayment = {
      guest: g.name,
      amount: total,
      method: g.paymentMethod || "Cash",
      date: new Date().toISOString().split("T")[0]
    };

    try {
      await addDoc(collection(db, "payments"), newPayment);

      setGuests(prev => prev.filter(x => x.id !== g.id));

      setRooms(prev =>
        prev.map(r =>
          r.name === g.room
            ? { ...r, status: "Available", guest: null, nights: 0 }
            : r
        )
      );

      alert("✅ Checked out successfully!");

    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  }

  // 🗑 DELETE SINGLE GUEST
  function deleteGuest(g) {
    setGuests(prev => prev.filter(x => x.id !== g.id));

    setRooms(prev =>
      prev.map(r =>
        r.name === g.room
          ? { ...r, status: "Available", guest: null, nights: 0 }
          : r
      )
    );

    alert("🗑 Guest removed!");
  }

  // 🧹 CLEAR ALL
  function clearAllGuests() {
    if (!confirm("Are you sure you want to CLEAR ALL guests?")) return;

    setGuests([]);

    setRooms(prev =>
      prev.map(r => ({
        ...r,
        status: "Available",
        guest: null,
        nights: 0
      }))
    );

    alert("🧹 All guests cleared!");
  }

  return (
    <div style={{ padding: 20, color: "#222" }}>
      <h2>👤 Guests</h2>

      {/* 🧹 CLEAR ALL BUTTON */}
      <div style={{ marginBottom: 15 }}>
        <button
          onClick={clearAllGuests}
          style={{
            ...btn,
            background: "#444",
            padding: "10px 15px"
          }}
        >
          🧹 Clear All Guests
        </button>
      </div>

      {guests.length === 0 && (
        <p style={{ color: "#666" }}>
          No guests currently checked in.
        </p>
      )}

      {guests.map((g, index) => (
        <div
          key={g.id || `${g.name}-${index}`}   // ✅ FIXED KEY ISSUE
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 15,
            marginBottom: 12,
            background: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            color: "#222"
          }}
        >
          {/* NAME */}
          <b style={{ fontSize: "16px" }}>
            {g.name}
          </b>

          {/* INFO */}
          <div style={{ marginTop: 5, fontSize: "14px" }}>
            Room: {g.room} | Nights: {g.nights}
          </div>

          {/* BUTTONS */}
          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <button
              style={{
                ...btn,
                background: "#2e7dff"
              }}
              onClick={() => checkout(g)}
            >
              💰 Check Out
            </button>

            <button
              style={{
                ...btn,
                background: "#e53935"
              }}
              onClick={() => deleteGuest(g)}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

////////////////////////// PAYMENTS ///////////////////////

const Payments = ({ payments, setPayments }) => {
  const methods = ["Cash", "GCash", "Bank Transfer"];

  // 🧹 CLEAR ALL PAYMENTS
  async function clearAllPayments() {
    if (!confirm("Are you sure you want to CLEAR ALL payments?")) return;

    try {
      setPayments([]); // UI reset

      alert("🧹 All payments cleared!");
    } catch (err) {
      console.error(err);
      alert("Failed to clear payments");
    }
  }

  // STEP 1: group by method → then date
  const grouped = payments.reduce((acc, p) => {
    const method = p.method;

    if (!acc[method]) acc[method] = {};
    if (!acc[method][p.date]) acc[method][p.date] = [];

    acc[method][p.date].push(p);

    return acc;
  }, {});

  return (
    <div style={{ padding: "40px" }}>
      
      {/* HEADER + CLEAR BUTTON */}
      <h2 style={{ textAlign: "center" }}>
        💰 Daily Payment Audit
      </h2>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={clearAllPayments}
          style={{
            ...btn,
            background: "#444",
            padding: "10px 15px"
          }}
        >
          🧹 Clear All Payments
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "30px"
        }}
      >
        {methods.map((method) => {
          const methodData = grouped[method] || {};

          const methodTotal = Object.values(methodData)
            .flat()
            .reduce((sum, p) => sum + p.amount, 0);

          return (
            <div
              key={method}
              style={{
                width: "300px",
                background: "#fff",
                borderRadius: "15px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                padding: "20px",
                borderTop:
                  method === "Cash"
                    ? "5px solid #2e7d32"
                    : method === "GCash"
                    ? "5px solid #1e88e5"
                    : "5px solid #6a1b9a"
              }}
            >
              {/* METHOD HEADER */}
              <h3 style={{ textAlign: "center", color: "#111" }}>
                {method}
              </h3>

              <h2 style={{ textAlign: "center", color: "#000" }}>
                ₱{methodTotal}
              </h2>

              {/* EMPTY STATE */}
              {Object.keys(methodData).length === 0 && (
                <p style={{ textAlign: "center", color: "#777" }}>
                  No transactions
                </p>
              )}

              {Object.entries(methodData).map(([date, list]) => {
                const dailyTotal = list.reduce(
                  (sum, p) => sum + p.amount,
                  0
                );

                return (
                  <div
                    key={date}
                    style={{
                      marginTop: "15px",
                      padding: "10px",
                      border: "1px solid #ddd",
                      borderRadius: "10px",
                      background: "#fafafa"
                    }}
                  >
                    <h4 style={{ margin: 0, color: "#222" }}>
                      📅 {date}
                    </h4>

                    <p style={{ margin: "5px 0", fontWeight: "bold" }}>
                      Total: ₱{dailyTotal}
                    </p>

                    {list.map((p) => (
                      <div
                        key={p.id}
                        style={{
                          marginTop: "8px",
                          padding: "8px",
                          borderRadius: "8px",
                          background: "#fff",
                          border: "1px solid #eee",
                          fontSize: "13px",
                          color: "#111"
                        }}
                      >
                        <b>{p.guest}</b>
                        <br />
                        ₱{p.amount}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};


/////////////////////// STYLES ///////////////////////

const btn = {
  padding: "6px 12px",
  marginRight: "6px",
  marginTop: "8px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  color: "#fff",
  fontSize: "13px"
};
const styles = {
  container: {
    background: "#f6f1eb",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
    color: "#222",
    overflowX: "hidden"
  },

  layout: {
    display: "flex",
    flexDirection: "row"
  },

  sidebar: {
    width: "220px",
    minHeight: "100vh",
    background: "#8b6f5a",
    color: "#fff",
    padding: "20px",
    position: "fixed"
  },

  sidebarTitle: {
    marginBottom: "20px",
    fontWeight: "bold",
    fontSize: "18px"
  },

  sidebarItem: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px"
  },

  main: {
    marginLeft: "220px",
    width: "100%",
    paddingBottom: "50px"
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    background: "#8b6f5a",
    color: "#fff",
    flexWrap: "wrap",
    gap: "10px"
  },

  dashboard: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "15px",
    padding: "20px"
  },

  card: {
    background: "#ffffff",
    padding: "15px",
    borderRadius: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    color: "#222"
  },

  cardNumber: {
    fontSize: "22px",
    fontWeight: "bold"
  },

  sectionPage: {
    padding: "20px",
    textAlign: "center",
    color: "#333"
  },

  listItem: {
    marginTop: "10px",
    padding: "10px",
    background: "#ffffff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    color: "#111",
    fontSize: "14px"
  },

 
  "@media": {}
};