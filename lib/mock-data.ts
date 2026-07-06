export type Scooter = {
  id: string;
  number: string;
  battery: number;
  range: number;
  distance: number;
  price: number;
  available: boolean;
  station: string;
};

export const scooters: Scooter[] = [
  {
    id: "1",
    number: "VC-001",
    battery: 92,
    range: 38,
    distance: 0.2,
    price: 5,
    available: true,
    station: "Main Gate",
  },
  {
    id: "2",
    number: "VC-002",
    battery: 67,
    range: 24,
    distance: 0.4,
    price: 5,
    available: true,
    station: "Main Gate",
  },
  {
    id: "3",
    number: "VC-003",
    battery: 23,
    range: 8,
    distance: 0.6,
    price: 5,
    available: false,
    station: "Hostels",
  },
  {
    id: "4",
    number: "VC-004",
    battery: 88,
    range: 35,
    distance: 0.7,
    price: 5,
    available: true,
    station: "Hostels",
  },
  {
    id: "5",
    number: "VC-005",
    battery: 54,
    range: 19,
    distance: 1.1,
    price: 5,
    available: true,
    station: "Nursing Block",
  },
  {
    id: "6",
    number: "VC-006",
    battery: 78,
    range: 30,
    distance: 1.3,
    price: 5,
    available: true,
    station: "Library",
  },
];

export type Station = {
  id: string;
  name: string;
  slots: number;
  available: number;
  charging: number;
  distance: number;
};

export const stations: Station[] = [
  {
    id: "s1",
    name: "Main Gate",
    slots: 12,
    available: 5,
    charging: 4,
    distance: 0.1,
  },
  {
    id: "s2",
    name: "Hostels Block A",
    slots: 10,
    available: 3,
    charging: 2,
    distance: 0.5,
  },
  {
    id: "s3",
    name: "Nursing Block",
    slots: 8,
    available: 6,
    charging: 1,
    distance: 0.9,
  },
  {
    id: "s4",
    name: "Library Square",
    slots: 14,
    available: 9,
    charging: 3,
    distance: 1.2,
  },
  {
    id: "s5",
    name: "Sports Complex",
    slots: 6,
    available: 2,
    charging: 1,
    distance: 1.8,
  },
];

export type Trip = {
  id: string;
  date: string;
  duration: string;
  distance: number;
  amount: number;
  scooter: string;
};

export const trips: Trip[] = [
  {
    id: "t1",
    date: "Today · 09:14",
    duration: "12 min",
    distance: 2.3,
    amount: 45,
    scooter: "VC-001",
  },
  {
    id: "t2",
    date: "Yesterday · 18:02",
    duration: "8 min",
    distance: 1.4,
    amount: 28,
    scooter: "VC-004",
  },
  {
    id: "t3",
    date: "Mon · 13:21",
    duration: "21 min",
    distance: 4.1,
    amount: 78,
    scooter: "VC-002",
  },
  {
    id: "t4",
    date: "Sun · 10:48",
    duration: "5 min",
    distance: 0.9,
    amount: 18,
    scooter: "VC-005",
  },
];
