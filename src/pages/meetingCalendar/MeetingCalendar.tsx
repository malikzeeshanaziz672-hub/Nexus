import React, { useEffect } from "react";
import "cally"; // Import the Cally web component

export const MeetingCalendar: React.FC = () => {
  useEffect(() => {}, []);

  return (
    <div className="p-6 max-w-full min-h-screen mx-auto flex flex-col items-center justify-center bg-gray-200">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        Meeting Calendar
      </h1>
      <p className="text-gray-600 mb-6">
        View and schedule your upcoming meetings.
      </p>

      {/* Calendar Web Component */}
      <calendar-date className="bg-white border border-gray-300 shadow rounded w-full p-4">
        {/* Previous Button */}
        <svg
          {...({ slot: "previous" } as any)}
          aria-label="Previous"
          className="w-5 h-5 fill-current text-gray-700"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path fill="currentColor" d="M15.75 19.5 8.25 12l7.5-7.5"></path>
        </svg>

        {/* Next Button */}
        <svg
          {...({ slot: "previous" } as any)}
          aria-label="Previous"
          className="w-5 h-5 fill-current text-gray-700"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path fill="currentColor" d="m8.25 4.5 7.5 7.5-7.5 7.5"></path>
        </svg>

        <calendar-month></calendar-month>
      </calendar-date>
    </div>
  );
};

// export default MeetingCalendar;
