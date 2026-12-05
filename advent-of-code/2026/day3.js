import fs from "node:fs";

const data = fs.readFileSync("./input/day3.txt", "utf8");

let grid = data.trim().split("\n");

let normalSqrs = 0;
let rotatedSqrs = 0;
const trees = [];
grid.forEach((line, x) => {
  [...line].forEach((space, y) => {
    if (space === "#") trees.push([x, y]);
  });
});

for (let [x1, y1] of trees) {
  for (let [x2, y2] of trees) {
    let dx = x2 - x1;
    let dy = y2 - y1;

    if (
      dx === 0 &&
      dy > 0 &&
      trees.find((t) => t[1] === y1 && t[0] - x1 === dy) &&
      trees.find((t) => t[1] === y2 && t[0] - x2 === dy)
    )
      normalSqrs++;

    if (
      dx > 0 &&
      dy > 0 &&
      trees.find((t) => t[0] - x1 === dy && y1 - t[1] === dx) &&
      trees.find((t) => t[0] - x2 === dy && y2 - t[1] === dx)
    )
      rotatedSqrs++;
  }
}

console.log(normalSqrs, normalSqrs + rotatedSqrs);
