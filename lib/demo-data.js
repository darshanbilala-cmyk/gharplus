// Sample data for demo mode ONLY. Never real people, never saved anywhere.
export const DEMO = {
  society: "Green Meadows CHS",
  flat: "B-1204",
  role: "Owner",
  dues: { amount: 4850, daysLeft: 12 },
  waterTank: 72,
  gate: { expected: 3, inside: 1 },
  atGate: {
    name: "Rakesh Kumar",
    company: "Swiggy",
    purpose: "Food delivery",
    visits: "Came 6 times this month",
  },
  notices: [
    { title: "Power backup test", detail: "Tomorrow 11:00–11:15 AM. Lifts paused.", tag: "Notice" },
    { title: "Badminton court booked", detail: "Thu 24 Sep, 7–8 PM, Court 1", tag: "Booking" },
  ],
};

export const rupees = (n) => "₹" + n.toLocaleString("en-IN");
