import { useMeetings } from "../../context/MeetingContext";

export const UpcomingMeetings = () => {
  const { requests } = useMeetings();
  const confirmed = requests.filter((r) => r.status === "accepted");

  return (
    <div>
      <h2 className="font-semibold mb-2">Upcoming Meetings</h2>

      {confirmed.length === 0 && <p>No meetings yet</p>}

      {confirmed.map((m) => (
        <div key={m.id} className="border p-2 mb-2">
          {m.date} • {m.startTime} - {m.endTime}
        </div>
      ))}
    </div>
  );
};
