"use strict";

// Lesson 1: The Client and Server Model.
// Your standalone code and written observations for this lesson live here,
// as code and comments. The site work happens in the stretch-records folder.
//
// Step 4: how many requests did the single page load make? List three by name.
// 18 requests. Index.html, styles.css, script.js,artist.json
// Step 6: which files changed when you added the sixth artist, which did not,
// and why is that separation the point?
//only the artist.json file changed all other files did not change. The script fetches whatever is in the json file, this separates the code from the data
// Step 7: paste the console error the broken artists.json produced.
//Uncaught (in promise) SyntaxError: Unexpected non-whitespace character after JSON at position 366 (line 11 column 2), prettier kept removing the comma, so i placed it behind the square bracket
// Step 8: build one artist object, JSON.stringify() it, log the text,
const artist = { name: "Davido", genre: "Afrobeat", total: "16:21" };
const text = JSON.stringify(artist);
// JSON.parse() it back, and log one property of the result.
const back = JSON.parse(text);
console.log(back.name);
//
// STRETCH, step 9: describe your page as a system. Name the client, name the
// server, and state what the request asked for and what the response carried.
//Client: the card builder that requests artists from artists.json using the fetch keyword
//Server: the live server returns the response: artists.json data
//The javascript, script.js parses/interpret the response to return the cards
