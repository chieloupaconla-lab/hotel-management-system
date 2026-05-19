"use client";
import { useState } from "react";

export default function RoomsPage() {
  const [rooms, setRooms] = useState([
    { id: 1, name: "Room 101", status: "Available" },
    { id: 2, name: "Room 102", status: "Occupied" }
  ]);

  function toggleRoom(id) {
    setRooms(prev =>
      prev.map(r =>
        r.id === id
          ? { ...r, status: r.status === "Available" ? "Occupied" : "Available" }
          : r
      )
    );
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>🛏 Rooms</h1>

      {rooms.map(room => (
        <div key={room.id} style={box}>
          <p>{room.name} - {room.status}</p>

          <button onClick={() => toggleRoom(room.id)}>
            Toggle
          </button>
        </div>
      ))}
    </div>
  );
}

const box = {
  padding: 10,
  margin: 10,
  border: "1px solid #ddd"
};