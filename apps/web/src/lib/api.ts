const API_URL = "http://localhost:4000/api";

export async function analyzeIdentity(message: string) {
  const token = localStorage.getItem("personaos_token");
  console.log("TOKEN:", token);

  const res = await fetch(`${API_URL}/identity/analyze`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      message,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to analyze identity.");
  }

  return res.json();
}
