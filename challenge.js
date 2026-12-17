import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 3, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
  { name: "Pothos", daysSinceWater: 4, every: 7 },
];

// sort a copy: fewest days left comes first
const sorted = [...plants].sort((a, b) => daysLeft(a) - daysLeft(b));
console.log("Order of watering:", sorted.map((p) => p.name));

// find the first plant with the fewest days left
const soonest = plants.find((p) => daysLeft(p) === daysLeft(sorted[0]));
console.log(`Water soonest: ${soonest.name} (${daysLeft(soonest)} day(s) left)`);