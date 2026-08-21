"use strict";

// Lesson 2: Asynchronous JavaScript and the Event Loop.
// Standalone programs and observations go in this file as code and comments.

// ===== Provided program (task step 2): predict before you run =====
// Write your predicted output order as a comment BELOW, before running this
// file with node. Then run it, mark each line of your prediction right or
// wrong, and correct the wrong ones with one sentence each explaining why.

console.log("doors open");
setTimeout(() => console.log("encore"), 1000);
setTimeout(() => console.log("soundcheck"), 0);
console.log("main act");
setTimeout(() => console.log("intermission"), 500);
console.log("lights down");

// Your prediction:
// 1.doors open: true
// 2.main act:true
// 3.lights down: true
// 4.soundcheck:true
// 5.intermission:true
// 6. encore:true
// step 3 : the browser froze for 5 seconds and after 5 seconds the devtools console shows done and It unfroze.

// ===== Provided program (task step 4): trace the call stack =====
// Trace this as a written call stack diagram in comments, listing every push
// and pop in order. Then cause an error inside the innermost function and
// confirm the stack trace in the console matches your diagram, innermost
// first. Keep it commented out while you work on step 2.

function prepare(artist) {
  return "Now playing " + format(artist);
}
function format(artist) {
  //throw new Error("Something went wrong");
  return artist.name.toUpperCase();
}
console.log(prepare({ name: "Asake" }));
/*Push prepare() first
push format() second
push console()
pop console first
pop format second()
pop prepare() last*/
//step 5 setTimeout
console.log("one");
setTimeout(() => console.log("two"), 0);
console.log("three");
//step 6 setInterval()
let count = 10;

const countdown = setInterval(() => {
  console.log(count);

  if (count === 0) {
    clearInterval(countdown);
    console.log("Countdown stopped");
  }

  count--;
}, 1000);
/*10
9
8
7
6
5
4
3
2
1
0
Countdown stopped*/
//A single threaded language such as Javascript executes one piece of javascript asynchronously at a time on the main thread.
