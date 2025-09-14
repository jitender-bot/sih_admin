export const menu = [
  {
    id: 1,
    title: "main",
    listItems: [
      {
        id: 1,
        title: "Overview",
        url: "/",
        icon: "home.svg",
      },
      {
        id: 2,
        title: "Analytics",
        url: "/users/1",
        icon: "log.svg",
      },
      {
        id: 3,
        title: "Appointments",
        url: "/users",
        icon: "user.svg",
      },
      {
        id: 4,
        title: "Peer Support",
        url: "/users",
        icon: "user.svg",
      },
      {
        id: 5,
        title: "Alerts",
        url: "/users",
        icon: "form.svg",
      },
      {
        id: 6,
        title: "Settings",
        url: "/",
        icon: "setting.svg",
      },
    ],
  },
];


export const topDealUsers = [
  {
    id: 1,
    img: "https://images.pexels.com/photos/8405873/pexels-photo-8405873.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student A",
    email: "elva@gmail.com",
    risk: "High",
  },
  {
    id: 2,
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student B",
    email: "linnie@gmail.com",
    risk: "Medium",
  },
  {
    id: 3,
    img: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student C",
    email: "brent@gmail.com",
    risk: "Low",
  },
  {
    id: 4,
    img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student D",
    email: "ninafoster@gmail.com",
    risk: "High",
  },
  {
    id: 5,
    img: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student E",
    email: "isaiahboyd@gmail.com",
    risk: "Medium",
  },
  {
    id: 6,
    img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student F",
    email: "claire.d@gmail.com",
    risk: "High",
  },
  {
    id: 7,
    img: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1600",
    username: "Student G",
    email: "rogerv@gmail.com",
    risk: "Low",
  }
];

export const chartBoxUser = {
  color: "#8884d8",
  icon: "/userIcon.svg",
  title: "Active Students",
  number: "12,238",
  dataKey: "users",
  percentage: 45,
  chartData: [
    { name: "Sun", users: 400 },
    { name: "Mon", users: 600 },
    { name: "Tue", users: 500 },
    { name: "Wed", users: 700 },
    { name: "Thu", users: 400 },
    { name: "Fri", users: 500 },
    { name: "Sat", users: 450 },
  ],
};

export const chartBoxProduct = {
  color: "skyblue",
  icon: "/productIcon.svg",
  title: "Students at Risk",
  number: "257",
  dataKey: "students",
  percentage: 21,
  chartData: [
    { name: "Sun", students: 100 },
    { name: "Mon", students: 60 },
    { name: "Tue", students: 50 },
    { name: "Wed", students: 200 },
    { name: "Thu", students: 150 },
    { name: "Fri", students: 300 },
    { name: "Sat", students: 95 },
  ],
};

export const chartBoxRevenue = {
  color: "teal",
  icon: "/revenueIcon.svg",
  title: "Appointments Booked",
  number: "1200",
  dataKey: "revenue",
  percentage: -12,
  chartData: [
    { name: "Sun", revenue: 400 },
    { name: "Mon", revenue: 600 },
    { name: "Tue", revenue: 500 },
    { name: "Wed", revenue: 700 },
    { name: "Thu", revenue: 400 },
    { name: "Fri", revenue: 500 },
    { name: "Sat", revenue: 450 },
  ],
};

export const chartBoxConversion = {
  color: "gold",
  icon: "/conversionIcon.svg",
  title: "Total Ratio",
  number: "2.6",
  dataKey: "ratio",
  percentage: 12,
  chartData: [
    { name: "Sun", ratio: 400 },
    { name: "Mon", ratio: 600 },
    { name: "Tue", ratio: 500 },
    { name: "Wed", ratio: 700 },
    { name: "Thu", ratio: 400 },
    { name: "Fri", ratio: 500 },
    { name: "Sat", ratio: 450 },
  ],
};


export const barChartBoxVisit = {
  title: "Visits per Day",
  color: "#FF8042",
  dataKey: "visit",
  chartData: [
    { name: "Sun", visit: 4000 },
    { name: "Mon", visit: 3000 },
    { name: "Tue", visit: 2000 },
    { name: "Wed", visit: 2780 },
    { name: "Thu", visit: 1890 },
    { name: "Fri", visit: 2390 },
    { name: "Sat", visit: 3490 },
  ],
};

export const barChartBoxRevenue = {
  title: "Appointments per Day",
  color: "#8884d8",
  dataKey: "profit",
  chartData: [
    { "name": "Sun", "profit": 4000 },
    { "name": "Mon", "profit": 3000 },
    { "name": "Tue", "profit": 2000 },
    { "name": "Wed", "profit": 2780 },
    { "name": "Thu", "profit": 1890 },
    { "name": "Fri", "profit": 2390 },
    { "name": "Sat", "profit": 3490 }
  ],
};

export const pieChartBoxData = {
  title: "Most Accessed Resources",
  chartData: [
  { name: "Mindfulness Basics", value: 400, color: "#0088FE" },
  { name: "Breathing Audio", value: 300, color: "#00C49F" },
  { name: "Coping with stress", value: 300, color: "#FFBB28" },
  { name: "Improve Sleep", value: 200, color: "#FF8042" },
  ],
};

export const bigChartData = {
  chartData: [
    { name: "Sun", books: 4000, clothes: 2400, electronics: 2400 },
    { name: "Mon", books: 3000, clothes: 1398, electronics: 2210 },
    { name: "Tue", books: 2000, clothes: 9800, electronics: 2290 },
    { name: "Wed", books: 2780, clothes: 3908, electronics: 2000 },
    { name: "Thu", books: 1890, clothes: 4800, electronics: 2181 },
    { name: "Fri", books: 2390, clothes: 3800, electronics: 2500 },
    { name: "Sat", books: 3490, clothes: 4300, electronics: 2100 },
  ],
};





