"use strict";

// Lesson 3: Promises, async, and await.
// Standalone programs and observations go in this file as code and comments.
// The loader work happens in stretch-records/script.js.
//
// Step 3, the ordering puzzle: write a program mixing plain logs, a zero
// delay timer, and a settled Promise reaction. Predict the full output order
// in comments before running, then explain in one sentence why the Promise
// beat the timer.    Predictions
console.log("A");
setTimeout(() => {
  console.log("B");
}, 0);
Promise.resolve().then(() => {
  console.log("C");
});
console.log("D");
//predictions: A
//D
//C
//B
// Promise beats the timer because they are microtasks, so they are processed before the timer's callback in the queue.
// Step 6: paste the final rethrown message that reached the top.

//Rethrowing
/*async function loadHomePage() {
  try {
    await loadArtists();
  } catch (error) {
    throw new Error("Artist failed to load. Please refresh the page. " + error.message);
  }
}
loadHomePage();
/*script.js:64 Required data is missing name
(anonymous) @ script.js:64
index.html:97 Live reload enabled.
2script.js:39 Artist loading finished.*/
//Promise concurrency
const taskA = new Promise((resolve) => {
  setTimeout(() => resolve("Load Artists"), 1000);
});
const taskB = new Promise((resolve) => {
  setTimeout(() => resolve("Load Photos"), 500);
});
const taskC = new Promise((resolve) => {
  setTimeout(() => resolve("Load Genres"), 1500);
});
//promiseall
Promise.all([taskA, taskB, taskC]).then((results) => {
  console.log(results);
});
//const [artists, label] = await Promise.all([loadArtists(), loadLabel()]);
//Reject
const taskD = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject(new Error("Photos failed to load"));
  }, 2000);
});
// promiseall with the rejected task
Promise.all([taskA, taskC, taskD])
  .then((results) => {
    console.log(results);
  })
  .catch((error) => {
    console.error(error.message);
  });
//the whole promise all rejects and photos failed to load error message was returned.
//Promise allsettled
Promise.allSettled([taskA, taskC, taskD]).then((results) => {
  console.log(results);
});
//Although the one of the promises was rejected, allsettled allows us to keep the successful ones
