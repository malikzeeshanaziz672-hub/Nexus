// import { MeetingRequest } from "../../types/meeting";
// import { useMeetings } from "../../context/MeetingContext";

// export const MeetingRequestCard = ({
//   request,
// }: {
//   request: MeetingRequest;
// }) => {
//   const { updateStatus } = useMeetings();

//   return (
//     <div className="border p-3 mb-2">
//       <p>
//         {request.date} • {request.startTime} - {request.endTime}
//       </p>

//       {request.status === "pending" && (
//         <div className="mt-2 flex gap-2">
//           <button
//             onClick={() => updateStatus(request.id, "accepted")}
//             className="bg-green-600 text-white px-3 py-1"
//           >
//             Accept
//           </button>
//           <button
//             onClick={() => updateStatus(request.id, "declined")}
//             className="bg-red-600 text-white px-3 py-1"
//           >
//             Decline
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };
import { AvailabilityManager } from "../../components/calendar/AvailabilityManager";

export const MeetingCalendar = () => {
  return (
    <div className="min-h-screen bg-gray-200 p-6">
      <h1 className="text-2xl font-bold mb-4">Meeting Calendar</h1>

      {/* Show the available slots */}
      <AvailabilityManager />
    </div>
  );
};
