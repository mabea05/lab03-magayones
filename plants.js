const firstThree = [
  { name: "Monstera", daysSinceWater: 6, every: 7 },
  { name: "Snake Plant", daysSinceWater: 3, every: 14 },
  { name: "Basil", daysSinceWater: 2, every: 2 },
];

// destructuring the first plant
const { name, every } = firstThree[0];
console.log(`First plant: ${name}, water every ${every} days`);

// spread to add a fourth plant
const plants = [...firstThree, { name: "Pothos", daysSinceWater: 4, every: 7 }];

const names = plants.map((p) => p.name);
const thirsty = plants.filter((p) => p.daysSinceWater >= p.every - 1);
const total = plants.reduce((sum, p) => sum + p.daysSinceWater, 0);

console.log("Names:", names);
console.log("Thirsty plants:", thirsty);
console.log("Total days:", total);