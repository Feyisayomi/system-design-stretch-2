"use strict";

// The roster, exactly where the JavaScript course's finale left it: an array
// of artist objects at the top of the file, and one repeatable rule that
// renders it. In this course the data moves out of this file, step by step.
/*fetch("artists.json")
  .then((response) => response.json())
  .then((artists) => renderCards(artists));*/
const statusBox = document.querySelector(".status");
statusBox.textContent = "Loading artists...";

/*setTimeout(() => {
  fetch("artists.json")
    .then((response) => response.json())
    .then((artists) => {
      renderCards(artists);
    })
    .catch((error) => {
      statusBox.textContent = "Load failed.";
      console.error(error);
    })
    .finally(() => {
      statusBox.textContent = "";
    });
}, 2000);*/

const cardArea = document.querySelector(".cards");
//Rewrite the loader using the async/wait
async function loadArtists() {
  try {
    const response = await fetch("artists.json");
    const artists = await response.json();

    renderCards(artists);
  } catch (error) {
    statusBox.textContent = "Sorry, we couldn't load the artists.";
    console.error(error);
  } finally {
    console.log("Artist loading finished.");
  }
}
loadArtists();
//custom error class
class MissingDataError extends Error {
  constructor(field) {
    super("Required data is missing " + field);
    this.name = "MissingDataError";
  }
}
//checking function
function checkArtist(artist) {
  if (!artist.name) {
    throw new MissingDataError("name");
  }
  return artist;
}
//throwing
try {
  checkArtist({
    genre: "Afrobeats",
    total: "14:08",
  });
} catch (error) {
  console.error(error.message);
}
//Rethrowing
/*async function loadHomePage() {
  try {
    await loadArtists();
  } catch (error) {
    throw new Error(Artist failed to load. Please refresh the page " + error.message);
  }
}
loadHomePage();*/
// Every artist currently on the page, whatever the data's source. renderCards
// maintains this list, so the shuffle button and the form keep working no
// matter where the artists came from.
const roster = [];

// One card from one artist: the shared builder, used by the first render
// and by the form below.
function buildCard(artist) {
  const card = document.createElement("article");
  if (artist.photo) {
    const photo = document.createElement("img");
    photo.src = artist.photo;
    photo.alt = `${artist.name}, artist photo`;
    card.append(photo);
  }
  const title = document.createElement("h3");
  title.textContent = artist.name;
  const line = document.createElement("p");
  line.textContent = `${artist.genre}, ${artist.total} of music`;
  card.append(title, line);
  return card;
}

function renderCards(list) {
  for (const artist of list) {
    roster.push(artist);
    cardArea.append(buildCard(artist));
  }
}

// Shuffle: pick a random artist and feature them.
const shuffleButton = document.querySelector(".shuffle");

shuffleButton.addEventListener("click", () => {
  if (roster.length === 0) return;
  const pick = roster[Math.floor(Math.random() * roster.length)];
  document.querySelector(".featured").textContent =
    `Featured today: ${pick.name}`;
});
/*document.querySelector("#freeze").addEventListener("click", () => {
  const until = Date.now() + 5000;
  while (Date.now() < until) {
    // spin for five seconds
  }
  console.log("done");
});*/

// The suggestion form: an empty submission does nothing, because an empty
// string is falsy.
const form = document.querySelector(".signup");
const nameInput = document.querySelector("#artist-name");
const genreInput = document.querySelector("#artist-genre");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value;
  if (name) {
    const genre = genreInput.value || "Unsigned";
    renderCards([{ name: name, genre: genre, total: "0:00" }]);
    nameInput.value = "";
    genreInput.value = "";
  }
});
