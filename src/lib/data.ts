export const placeholderImages = [
    'https://picsum.photos/seed/1/200/200',
    'https://picsum.photos/seed/2/200/200',
    'https://picsum.photos/seed/3/200/200',
    'https://picsum.photos/seed/4/200/200',
    'https://picsum.photos/seed/5/200/200',
    'https://picsum.photos/seed/6/200/200',
]

export const chartData = [
  { month: "January", carbonFootprint: 4200 },
  { month: "February", carbonFootprint: 4100 },
  { month: "March", carbonFootprint: 4050 },
  { month: "April", carbonFootprint: 3800 },
  { month: "May", carbonFootprint: 3600 },
  { month: "June", carbonFootprint: 3450 },
];

export const recentActivities = [
    { title: "Route A-4 Optimized", description: "Re-routed via Sector 5 to avoid traffic.", time: "2m ago" },
    { title: "Cab Pool #3 Merged", description: "Merged with Pool #7, saving one vehicle.", time: "15m ago" },
    { title: "Vendor Alert: SK Travels", description: "Cab #DL01AB1234 reassigned.", time: "28m ago" },
    { title: "High No-Show Risk", description: "3 employees flagged for morning shift.", time: "1h ago" },
];

export const mockHistoricalData = `date,employee_id,status,shift,weather
2023-05-01,E101,Present,Morning,Sunny
2023-05-01,E102,Present,Morning,Sunny
2023-05-01,E103,No-Show,Morning,Sunny
2023-05-02,E101,Present,Morning,Rainy
2023-05-02,E102,No-Show,Morning,Rainy
2023-05-02,E103,Present,Morning,Rainy
2023-05-03,E201,Present,Evening,Clear
2023-05-03,E202,Present,Evening,Clear
`;

export const mockEmployees = [
  { id: "E101", name: "Alice Johnson", location: { latitude: 28.6139, longitude: 77.2090 } },
  { id: "E102", name: "Bob Williams", location: { latitude: 28.6150, longitude: 77.2195 } },
  { id: "E103", name: "Charlie Brown", location: { latitude: 28.7041, longitude: 77.1025 } },
  { id: "E104", name: "Diana Miller", location: { latitude: 28.7052, longitude: 77.1035 } },
  { id: "E105", name: "Eve Davis", location: { latitude: 28.5355, longitude: 77.2655 } },
  { id: "E106", name: "Frank White", location: { latitude: 28.5365, longitude: 77.2665 } },
];

export const mockCurrentCabPools = [
    ["E101", "E102", "E105"],
    ["E103", "E104", "E106"]
];
