// grab the presidents data from the file
import {presidents} from "../data/presidents.mjs";
console.log(presidents);

// reference to the ids on our web page
const displayPresidents = document.querySelector("#showPresidents");

//path to movie photos
const pathStart = "https://resources.dgmuvu.com/presidents/";

// ------------- FILTER MOVIES MOVIES -------------

// Respond to btn-all click
document.querySelector("#btn-all").addEventListener("click", (e) => {
  showFilteredPresidents(presidents);
  updateSubNav(e.target.id);
});

// Respond to btn-republican click
document.querySelector("#btn-republican").addEventListener("click", (e) => {
  const filteredPresidents = presidents.filter((president) => president.party === "Republican");
  showFilteredPresidents(filteredPresidents);
  updateSubNav(e.target.id);
});

// Respond to btn-democratic click
document.querySelector("#btn-democratic").addEventListener("click", (e) => {
  const filteredPresidents = presidents.filter((president) => president.party === "Democratic");
  showFilteredPresidents(filteredPresidents);
  updateSubNav(e.target.id);
});

// Respond to btn-democratic-republican click
document.querySelector("#btn-democratic-republican").addEventListener("click", (e) => {
  const filteredPresidents = presidents.filter((president) => president.party === "Democratic-Republican");
  showFilteredPresidents(filteredPresidents);
  updateSubNav(e.target.id);
});

// Respond to btn-whig click
document.querySelector("#btn-whig").addEventListener("click", (e) => {
  const filteredPresidents = presidents.filter((president) => president.party === "Whig");
  showFilteredPresidents(filteredPresidents);
  updateSubNav(e.target.id);
});

// Respond to btn-federalist click
document.querySelector("#btn-federalist").addEventListener("click", (e) => {
  const filteredPresidents = presidents.filter((president) => president.party === "Federalist");
  showFilteredPresidents(filteredPresidents);
  updateSubNav(e.target.id);
});

// Respond to btn-none click
document.querySelector("#btn-none").addEventListener("click", (e) => {
  const filteredPresidents = presidents.filter((president) => president.party === "None");
  showFilteredPresidents(filteredPresidents);
  updateSubNav(e.target.id);
});

// ------------- WAYFINDING ON BUTTONS -------------
function updateSubNav(buttonID) {
  // Remove the active class from all buttons
  const allButtons = document.querySelectorAll(".partyNav button");

  allButtons.forEach((btn) => {
    btn.className = "";
  });

  // Add the active class to the current button
  document.querySelector(`#${buttonID}`).className = "current";
}

// --------------- SHOW ALL PRESIDENTS -----------------
function showFilteredPresidents(filteredPresidents) {
  displayPresidents.innerHTML = "";

  filteredPresidents.forEach((president) => {
    // Create a heading two for the president name
    let presidentName = document.createElement("h2");
    presidentName.innerText = president.name;

    // Create an image element for the president photo
    let presidentImage = document.createElement("img");
    presidentImage.src = pathStart + president.image;
    presidentImage.alt = president.name;
    presidentImage.loading = "lazy";

    // Create a paragraph for the president term
    let presidentTerm = document.createElement("p");
    presidentTerm.innerText = `Served ${president.start} to ${president.end}`;

    // Create a paragraph for the president party
    let presidentParty = document.createElement("p");
    presidentParty.innerText = `Party: ${president.party}`;

    // Create a section for each card
    let presidentCard = document.createElement("section");
    presidentCard.className = president.party.toLowerCase();

    // Build the section with child elements
    presidentCard.appendChild(presidentName);
    presidentCard.appendChild(presidentImage);
    presidentCard.appendChild(presidentTerm);
    presidentCard.appendChild(presidentParty);

    // Add a new card to the page
    displayPresidents.appendChild(presidentCard);
  });
}

// Populate page by default
showFilteredPresidents(presidents);
updateSubNav("btn-all");
