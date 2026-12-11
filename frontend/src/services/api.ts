
const API_URL = "/api";

export async function checkApiConnection() {
  try {
    const response = await fetch(`${API_URL}/health`);

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Connexion à l'API MYNITY impossible :", error);
    throw error;
  }
}
