import { getUserData, getUserRepos } from "./src/api.js";
import {
  displayUser,
  displayError,
  displayLoading,
  renderRecentSearches
} from "./src/render.js";

const form = document.getElementById("search-form");
const input = document.getElementById("username-input");

let recentSearches = JSON.parse(localStorage.getItem("recentSearches")) || [];

renderRecentSearches(recentSearches, searchUser);

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = input.value.trim();
  if (!username) return;

  searchUser(username);
  input.value = "";
});

async function searchUser(username) {
  displayLoading();

  try {
    const userData = await getUserData(username);
    const repos = await getUserRepos(username);

    displayUser(userData, repos);

    saveToHistory(username);

  } catch (error) {
    displayError(error.message);
  }
}

// 🔥 Sauvegarde historique
function saveToHistory(username) {
  if (!recentSearches.includes(username)) {
    recentSearches.unshift(username);
    recentSearches = recentSearches.slice(0, 5);
    localStorage.setItem("recentSearches", JSON.stringify(recentSearches));
    renderRecentSearches(recentSearches, searchUser);
  }
}
