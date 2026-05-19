"use client";
import { useState, useEffect } from "react";



import { collection, addDoc } from "firebase/firestore";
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

  const defaultRooms = [
    { id: 1, name: "Standard Room 101", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 2, name: "Standard Room 102", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 3, name: "Standard Room 103", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 4, name: "Standard Room 104", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 5, name: "Standard Room 105", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 6, name: "Standard Room 106", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 7, name: "Standard Room 107", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 8, name: "Standard Room 108", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 9, name: "Standard Room 109", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 10, name: "Standard Room 110", type: "Standard", status: "Available", maxOccupants: 2, price: 1500, guest: null, nights: 0 },
    { id: 11, name: "Deluxe Room 201", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 12, name: "Deluxe Room 202", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 13, name: "Deluxe Room 203", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 14, name: "Deluxe Room 204", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 15, name: "Deluxe Room 205", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 16, name: "Deluxe Room 206", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 17, name: "Deluxe Room 207", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 18, name: "Deluxe Room 208", type: "Deluxe", status: "Available", maxOccupants: 4, price: 2500, guest: null, nights: 0 },
    { id: 19, name: "Suite 301", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { id: 20, name: "Suite 302", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { id: 21, name: "Suite 303", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { id: 22, name: "Suite 304", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { id: 23, name: "Suite 305", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { id: 24, name: "Suite 306", type: "Suite", status: "Available", maxOccupants: 6, price: 4000, guest: null, nights: 0 },
    { id: 25, name: "Specialty Room 401", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { id: 26, name: "Specialty Room 402", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { id: 27, name: "Specialty Room 403", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { id: 28, name: "Specialty Room 404", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { id: 29, name: "Specialty Room 405", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
    { id: 30, name: "Specialty Room 406", type: "Specialty", status: "Available", maxOccupants: 8, price: 6000, guest: null, nights: 0 },
  ];

const [rooms, setRooms] = useState(() => {
  if (typeof window === "undefined") {
    return defaultRooms;
  }

  const savedRooms = localStorage.getItem("rooms");

  if (!savedRooms || JSON.parse(savedRooms).length < 10) {
    return defaultRooms;
  }

  return JSON.parse(savedRooms);
});


   const [reservations, setReservations] = useState(() => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("reservations") || "[]");
});
  const [guests, setGuests] = useState(() => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("guests") || "[]");
});
  const [payments, setPayments] = useState(() => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("payments") || "[]");
});


const [roomStock, setRoomStock] = useState({
  Standard: 10,
  Deluxe: 8,
  Suite: 6,
  Specialty: 6
});

// SAVE RESERVATIONS
useEffect(() => {
  localStorage.setItem(
    "reservations",
    JSON.stringify(reservations)
  );
}, [reservations]);

// SAVE GUESTS
useEffect(() => {
  localStorage.setItem(
    "guests",
    JSON.stringify(guests)
  );
}, [guests]);

// SAVE PAYMENTS
useEffect(() => {
  localStorage.setItem(
    "payments",
    JSON.stringify(payments)
  );
}, [payments]);

// SAVE ROOMS
useEffect(() => {
  localStorage.setItem(
    "rooms",
    JSON.stringify(rooms)
  );
}, [rooms]);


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
          setRoomStock={setRoomStock}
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
    <div style={styles.sidebar}>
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
    
    <div style={styles.main}>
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
  roomStock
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

  // OPEN BOOKING
  function openBooking(room) {
    if (roomStock[room.type] <= 0) return;

    setSelectedRoom(room);
    setModalOpen(true);
    setGuestName("");
    setNights(1);
    setPaymentMethod("Cash");
  }

  // TOGGLE OCCUPIED (FIXED)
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

   const newReservation = {
  id: Date.now(),
  room: selectedRoom.name,
  guest: guestName,
  nights,
  price: selectedRoom.price,
  paymentMethod, 
  checkedIn: false,
  type: selectedRoom.type,
  createdAt: new Date()
};

    try {
      await addDoc(collection(db, "reservations"), newReservation);

      // ADD RESERVATION
      setReservations(prev => [...prev, newReservation]);

      // UPDATE ROOM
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

      // UPDATE STOCK
      setRoomStock(prev => ({
        ...prev,
        [selectedRoom.type]: prev[selectedRoom.type] - 1
      }));

      setModalOpen(false);
      setSelectedRoom(null);

      alert("🎉 Booking Successful!");
    } catch (error) {
      console.error(error);
      alert("Booking failed");
    }
  }

  return (
    <div style={styles.sectionPage}>
      <h2>🛏 Rooms Management</h2>

      {/* BOOKING MODAL */}
      <Modal
        isOpen={modalOpen}
        title="Book Room"
        onClose={() => setModalOpen(false)}
      >
        <p>Room: {selectedRoom?.name}</p>

        <input
          placeholder="Guest Name"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        <input
          type="number"
          min="1"
          value={nights}
          onChange={(e) => setNights(Number(e.target.value))}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        {/* PAYMENT METHOD */}
        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Payment Method:</label>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            style={{
              marginLeft: "10px",
              padding: "6px",
              borderRadius: "6px"
            }}
          >
            <option value="Cash">Cash</option>
            <option value="GCash">GCash</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>

        <button
          onClick={confirmBooking}
          style={{ ...styles.cardButton, background: "#006400" }}
        >
          Confirm Booking
        </button>
      </Modal>
      

      {/* CLICK INSTRUCTION (BEFORE ROOM TYPES) */}
<div
  style={{
    textAlign: "center",
    margin: "20px auto",
    padding: "12px",
    background: "#f6f1eb",
    borderRadius: "10px",
    fontWeight: "bold",
    color: "#6b5848",
    width: "60%",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  }}
>
   Click a room type below to book your stay
</div>


      {/* ROOM TYPES (CENTERED UI) */}
      {!selectedType && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "25px",
            padding: "40px 20px"
          }}
        >
          {Object.keys(groupedRooms).map(type => (
            <div
              key={type}
              onClick={() => setSelectedType(type)}
              style={{
                width: "220px",
                height: "140px",
                background: "#fff",
                borderRadius: "15px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                borderTop: `5px solid ${typeColors[type]}`
              }}
            >
              <h2 style={{ color: typeColors[type] }}>{type}</h2>

              <p style={{ fontWeight: "bold" }}>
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

      {/* ROOM LIST */}
      {selectedType &&
        groupedRooms[selectedType].map(room => (
          <div key={room.id} style={styles.listItem}>
            <strong>{room.name}</strong> - ₱{room.price}

            <div>
              <button
                onClick={() => openBooking(room)}
                style={styles.cardButton}
              >
                Book
              </button>

              <button
                onClick={() => toggleOccupied(room.id)}
                style={{
                  ...styles.cardButton,
                  background:
                    room.status === "Available" ? "#e53935" : "#2e7d32"
                }}
              >
                {room.status === "Available"
                  ? "Mark Occupied"
                  : "Mark Available"}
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
  setReservations,
  rooms
}) => {
  const [editModal, setEditModal] = useState(false);
  const [editReservation, setEditReservation] = useState(null);
  const [editGuest, setEditGuest] = useState("");
  const [editNights, setEditNights] = useState(1);

  function saveUpdate() {
    if (!editReservation) return;

    const updatedRoomName = editReservation.room;

    setReservations(prev =>
      prev.map(r =>
        r.id === editReservation.id
          ? { ...r, guest: editGuest, nights: editNights }
          : r
      )
    );

    setRooms(prev =>
      prev.map(room =>
        room.name === updatedRoomName
          ? { ...room, guest: editGuest, nights: editNights }
          : room
      )
    );

    setEditModal(false);
    setEditReservation(null);
  }

  function handleCheckIn(res) {
    if (res.checkedIn) return;

    const guestData = {
      id: Date.now(), // simple unique id
      name: res.guest,
      room: res.room,
      nights: res.nights,
      paymentMethod: res.paymentMethod
    };

    // ADD TO GUESTS (ONLY ONCE — FIXED BUG)
    setGuests(prev => [...prev, guestData]);

    // mark reservation as checked in first (optional UI state)
    setReservations(prev =>
      prev.map(r =>
        r.id === res.id ? { ...r, checkedIn: true } : r
      )
    );

    // remove reservation after short delay
    setTimeout(() => {
      setReservations(prev =>
        prev.filter(r => r.id !== res.id)
      );
    }, 200);
  }

  function handleDelete(res) {
    const roomName = res.room;

    setReservations(prev =>
      prev.filter(r => r.id !== res.id)
    );

    setRooms(prev =>
      prev.map(room =>
        room.name === roomName
          ? {
              ...room,
              status: "Available",
              guest: null,
              nights: 0
            }
          : room
      )
    );
  }

  return (
    <div style={{ padding: 20, color: "#222" }}>
      <h2>📅 Reservations</h2>

      <Modal
        isOpen={editModal}
        title="Update Reservation"
        onClose={() => setEditModal(false)}
      >
        <input
          value={editGuest}
          onChange={(e) => setEditGuest(e.target.value)}
          placeholder="Guest Name"
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />

        <input
          type="number"
          min="1"
          value={editNights}
          onChange={(e) => setEditNights(Number(e.target.value))}
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />

        <button onClick={saveUpdate} style={{ ...btn, background: "#2e7dff" }}>
          Save Changes
        </button>
      </Modal>

      {reservations.length === 0 && (
        <p style={{ color: "#666" }}>No reservations yet.</p>
      )}

      {reservations.map(res => (
        <div
          key={res.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            padding: 15,
            marginBottom: 12,
            background: "#fff",
            color: "#222"
          }}
        >
          <b>{res.guest}</b>

          <div style={{ marginTop: 5 }}>
            Room: {res.room} | Nights: {res.nights} | Payment: {res.paymentMethod}
          </div>

          <div style={{ marginTop: 10 }}>
            <button
              style={{
                ...btn,
                background: res.checkedIn ? "#999" : "#2e7dff"
              }}
              onClick={() => handleCheckIn(res)}
            >
              {res.checkedIn ? "✔ Checked In" : "🏨 Check In"}
            </button>

            <button
              style={{ ...btn, background: "#ffb020" }}
              onClick={() => {
                setEditReservation(res);
                setEditGuest(res.guest);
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
    </div>
  );
};

/////////////////////// GUESTS ///////////////////////

const Guests = ({ guests, setGuests, setPayments, setRooms, rooms, reservations }) => {
function checkout(g) {
  const room = rooms.find(r => r.name === g.room);
  if (!room) return;

  const total = g.nights * room.price;

  const method = g.paymentMethod || "Cash"; // 👈 FORCE SOURCE

  const newPayment = {
    id: Date.now(),
    guest: g.name,
    amount: total,
    method: method,   // ✅ ALWAYS CORRECT METHOD
    date: new Date().toISOString().split("T")[0]
  };

  setPayments(prev => [...prev, newPayment]);

  setGuests(prev => prev.filter(x => x.id !== g.id));

  setRooms(prev =>
    prev.map(r =>
      r.name === g.room
        ? {
            ...r,
            status: "Available",
            guest: null,
            nights: 0
          }
        : r
    )
  );
}

  return (
    <div style={{ padding: 20, color: "#222" }}>
      <h2>👤 Guests</h2>

      {guests.length === 0 && (
        <p style={{ color: "#666" }}>No guests currently checked in.</p>
      )}

      {guests.map(g => (
        <div
          key={g.id}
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
          <b style={{ fontSize: "16px" }}>{g.name}</b>

          <div style={{ marginTop: 5 }}>
            Room: {g.room} | Nights: {g.nights}
          </div>

          <div style={{ marginTop: 10 }}>
            <button
              style={{ ...btn, background: "#2e7dff" }}
              onClick={() => checkout(g)}
            >
              💰 Check Out
            </button>

            <button
              style={{ ...btn, background: "#ffb020" }}
            >
              ✏ Update
            </button>

            <button
              style={{ ...btn, background: "#e53935" }}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};


//////////////////////////PAYMENTS/////////////////
const Payments = ({ payments }) => {
  const methods = ["Cash", "GCash", "Bank Transfer"];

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
      <h2 style={{ textAlign: "center" }}>
        💰 Daily Payment Audit
      </h2>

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

          // total per method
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

              {/* DAYS INSIDE METHOD */}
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
                    {/* DATE HEADER */}
                    <h4 style={{ margin: 0, color: "#222" }}>
                      📅 {date}
                    </h4>

                    <p style={{ margin: "5px 0", fontWeight: "bold" }}>
                      Total: ₱{dailyTotal}
                    </p>

                    {/* TRANSACTIONS */}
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
  color: "#222"   // ✅ FORCE DARK TEXT
},


  navbar: { display: "flex", justifyContent: "space-between", padding: "15px 40px", background: "#8b6f5a", color: "#fff" },
  navLinks: { display: "flex", gap: "10px" },
  navLink: { padding: "8px 15px", background: "#a3b18a", borderRadius: "8px", cursor: "pointer", fontWeight: "500", color: "#fff" },
  navLinkActive: { boxShadow: "0 0 0 2px #6b5848 inset", background: "#6b8e23", color: "#fff" },
  hero: { textAlign: "center", padding: "50px", background: "#e9d5c5", color: "#4a3b2f" },
  heroTitle: { fontSize: "26px", fontWeight: "bold" },
  button: { padding: "10px 20px", background: "#7da17d", border: "none", borderRadius: "8px", color: "#fff", cursor: "pointer", fontWeight: "bold" },
  messageBox: { marginTop: "15px", padding: "10px", background: "#f7e6d9", borderRadius: "10px", color: "#4a3b2f", fontWeight: "bold" },
  dashboard: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "20px", padding: "40px" },
  card: {
  background: "#ffffff",
  padding: "20px",
  borderRadius: "12px",
  cursor: "pointer",
  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  color: "#222"
},
  cardTitle: { fontWeight: "bold", color: "#6b5848" },
  cardNumber: { fontSize: "28px", fontWeight: "bold" },
  cardButton: {
  marginTop: "10px",
  padding: "8px 15px",
  background: "#5c7c2f",
  color: "#ffffff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
},
  sectionPage: { padding: "40px", textAlign: "center", color: "#333" },
  listItem: {
  marginTop: "10px",
  padding: "12px",
  background: "#ffffff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  color: "#111"
},
  layout: {
  display: "flex"
},


sidebar: {
  width: "220px",
  minHeight: "100vh",
  background: "#8b6f5a",
  color: "#fff",   // keep white
  padding: "20px",
  position: "fixed"
},

sidebarTitle: {
  marginBottom: "20px",
  fontWeight: "bold"
},

sidebarItem: {
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "0.2s",
  fontWeight: "bold"
},

main: {
  marginLeft: "220px",
  width: "100%"
}


};