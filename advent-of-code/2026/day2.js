import fs from "node:fs";

const data = fs.readFileSync("./input/day2.txt", "utf8");

const program = data.trim();
const pattern = "roygbv";

function findDist(program) {
  let dist = 0;
  let currIdx = 0;

  for (const nextPos of program) {
    let nextIdx = pattern.indexOf(nextPos);
    let distance = nextIdx - currIdx;
    currIdx = nextIdx;
    dist += distance > 0 ? distance : 6 + distance;
  }

  return dist;
}

const optimalPattern = "rvbgyo";
let program2 = [...program].sort(
  (a, b) => optimalPattern.indexOf(a) - optimalPattern.indexOf(b),
);

console.log(findDist(program), findDist(program2));
