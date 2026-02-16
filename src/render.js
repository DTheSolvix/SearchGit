const container = document.getElementById("app-container");
const recentContainer = document.getElementById("recent-searches");

export function displayUser(data, repos) {
  const {
    avatar_url,
    name,
    bio,
    public_repos,
    followers
  } = data;

  const reposHTML = repos
    .map(repo => `
      <li>
        <a href="${repo.html_url}" 
           target="_blank"
           class="text-blue-600 hover:underline">
           ${repo.name}
        </a>
      </li>
    `)
    .join("");

  container.innerHTML = `
    <div class="bg-white p-6 rounded-xl shadow-md">
      <div class="flex flex-col items-center">
        <img src="${avatar_url}" 
             class="w-24 rounded-full mb-4" />
        <h2 class="text-xl font-bold">${name ?? "Nom non disponible"}</h2>
        <p class="text-gray-600 mb-4">${bio ?? ""}</p>

        <div class="flex gap-6 mb-4">
          <span><strong>Repos:</strong> ${public_repos}</span>
          <span><strong>Followers:</strong> ${followers}</span>
        </div>

        <h3 class="font-semibold mb-2">Derniers Repos</h3>
        <ul class="space-y-1">
          ${reposHTML}
        </ul>
      </div>
    </div>
  `;
}

export function displayError(message) {
  container.innerHTML = `
    <p class="text-red-600 font-semibold">${message}</p>
  `;
}

export function displayLoading() {
  container.innerHTML = `
    <p class="italic text-gray-500">Chargement...</p>
  `;
}

// 🔥 Gestion affichage historique
export function renderRecentSearches(searches, onClick) {
  recentContainer.innerHTML = searches
    .map(name => `
      <li>
        <button 
          class="bg-gray-200 px-3 py-1 rounded-full hover:bg-gray-300"
          data-username="${name}">
          ${name}
        </button>
      </li>
    `)
    .join("");

  document.querySelectorAll("[data-username]").forEach(button => {
    button.addEventListener("click", () => {
      onClick(button.dataset.username);
    });
  });
}
