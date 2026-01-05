import { useState } from "react";

type Slot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
};

export const AvailabilityManager = () => {
  const [slots, setSlots] = useState<Slot[]>([]);

  const addSlot = () => {
    setSlots((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        date: "2026-01-12",
        startTime: "10:00",
        endTime: "11:00",
      },
    ]);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-lg font-semibold mb-3">Availability</h2>

      <button
        onClick={addSlot}
        className="mb-3 px-3 py-1 bg-blue-600 text-white rounded"
      >
        + Add Slot
      </button>

      {slots.map((slot) => (
        <div key={slot.id} className="border p-2 mb-2 rounded">
          {slot.date} • {slot.startTime} - {slot.endTime}
        </div>
      ))}
    </div>
  );
};
