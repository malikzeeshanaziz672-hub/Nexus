export type AvailabilitySlot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
};

export type MeetingRequest = {
  id: string;
  fromUserId: string;
  toUserId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "pending" | "accepted" | "declined";
};
