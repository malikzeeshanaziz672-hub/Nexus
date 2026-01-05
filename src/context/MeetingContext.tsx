import { createContext, useContext, useState } from "react";
import { MeetingRequest } from "../types/meeting";

type MeetingContextType = {
  requests: MeetingRequest[];
  sendRequest: (req: MeetingRequest) => void;
  updateStatus: (id: string, status: "accepted" | "declined") => void;
};

const MeetingContext = createContext<MeetingContextType | null>(null);

export const MeetingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [requests, setRequests] = useState<MeetingRequest[]>([]);

  const sendRequest = (req: MeetingRequest) => {
    setRequests((prev) => [...prev, req]);
  };

  const updateStatus = (id: string, status: "accepted" | "declined") => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  return (
    <MeetingContext.Provider value={{ requests, sendRequest, updateStatus }}>
      {children}
    </MeetingContext.Provider>
  );
};

export const useMeetings = () => {
  const ctx = useContext(MeetingContext);
  if (!ctx) throw new Error("useMeetings must be used inside MeetingProvider");
  return ctx;
};
