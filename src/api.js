// src/api.js

export async function getUserData(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("Utilisateur non trouvé");
    }

    const data = await response.json();
    return data;

  } catch (error) {
    throw new Error(error.message || "Erreur lors de la récupération des données");
  }

   const response = await fetch(`https://api.github.com/users/${username}`);

  if (!response.ok) {
    throw new Error("Utilisateur non trouvé");
  }

  return await response.json();
}

// 🔥 Nouveau : récupérer les 5 derniers repos
export async function getUserRepos(username) {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
  );

  if (!response.ok) {
    throw new Error("Impossible de récupérer les repos");
  }

  return await response.json();
}
