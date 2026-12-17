import { daysLeft } from "./careUtils.js";

const plants = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 3, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
  { name: "Pothos", daysSinceWater: 4, every: 7 },
];

plants.forEach((p) => {
  console.log(`${p.name}: ${daysLeft(p)} day(s) left`);
});