import fs from "node:fs";

const data = fs.readFileSync("./input/day5.txt", "utf8");

const btns = data.trim().replaceAll(/[[\]]/g, "").split(" ");

function pressBtn(val, btn) {
  if (btn === "oct") {
    return Number(val.toString(8));
  }
  if (btn === "bksp") {
    return Number(String(val).slice(0, -1));
  }
  if (btn.startsWith("*")) {
    return val * Number(btn[1]);
  }
  if (btn.startsWith("/")) {
    return Math.floor(val / Number(btn[1]));
  }
  if (btn[1] === "-") {
    return Number(String(val).replaceAll(btn[0], btn[3]));
  }
  if (btn.length === 1) {
    return Number(String(val) + btn);
  }
}

let memo = [[0, 0]];
let p1 = new Set();
let p2 = new Set();

while (memo.length) {
  let [numPresses, val] = memo.shift();
  if (p2.has(val)) continue;
  if (numPresses <= 3) p1.add(val);
  p2.add(val);

  for (let btn of btns) {
    let newVal = pressBtn(val, btn);
    if (newVal < 10000) memo.push([numPresses + 1, newVal]);
  }
}

console.log([...p1].reduce((acc, val) => acc + val, 0));
console.log([...p2].reduce((acc, val) => acc + val, 0));
