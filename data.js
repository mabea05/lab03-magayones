const myPlants = [
  { name: "Monstera", location: "Living Room", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", location: "Bedroom", daysSinceWater: 3, every: 14 },
  { name: "Basil", location: "Kitchen", daysSinceWater: 2, every: 2 },
  { name: "Pothos", location: "Office", daysSinceWater: 4, every: 7 },
  { name: "Aloe Vera", location: "Balcony", daysSinceWater: 20, every: 21 },
];

// Q1: Which plants need water today or tomorrow? (filter)
const needsWater = myPlants.filter((p) => p.every - p.daysSinceWater <= 1);
console.log("Q1. Water soon:", needsWater.map((p) => p.name));

// Q2: Where is each plant? (map)
const locations = myPlants.map((p) => `${p.name} - ${p.location}`);
console.log("Q2. Locations:", locations);

// Q3: How many waterings are needed in 30 days? (reduce)
const waterings = myPlants.reduce((sum, p) => sum + Math.floor(30 / p.every), 0);
console.log("Q3. Waterings in 30 days:", waterings);
