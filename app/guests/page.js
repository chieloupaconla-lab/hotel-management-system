"use client";

export default function GuestsPage() {
  const guests = [];

  return (
    <div style={{ padding: 30 }}>
      <h1>👤 Guests</h1>

      {guests.map(g => (
        <div key={g.id}>
          {g.name}
        </div>
      ))}
    </div>
  );
}