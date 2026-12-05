import fs from "node:fs";

const data = fs.readFileSync("./input/day1.txt", "utf8");

const ids = data.trim().split("\n").map(Number);

const counts = new Map();
for (const id of ids) {
  counts.set(id, (counts.get(id) ?? 0) + 1);
}

const sorted = [...counts.entries()]
  .sort(([, a], [, b]) => b - a)
  .map(([id]) => id);

const prod = (nums) => nums.reduce((acc, n) => acc * n, 1);

console.log(prod(sorted.slice(0, 3)), prod(sorted.slice(-3)));
