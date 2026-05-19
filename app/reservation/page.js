"use client";

export default function ReservationsPage() {
  const reservations = [];

  return (
    <div style={{ padding: 30 }}>
      <h1>📅 Reservations</h1>

      {reservations.length === 0 && <p>No reservations yet</p>}
    </div>
  );
}