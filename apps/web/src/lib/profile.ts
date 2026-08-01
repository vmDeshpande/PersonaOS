import { getToken } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export type ProfileUser = {
  id: string;
  name: string;
  email: string;
};

export type ProfileResponse = {
  user: ProfileUser;
  identity?: Record<string, unknown> | null;
  roadmap?: Record<string, unknown> | null;
  resources?: Record<string, unknown> | null;
  reflections?: Array<{
    date?: string;
    reflection?: string;
    analysis?: Record<string, unknown>;
  }>;
};

export async function getCurrentProfile(): Promise<ProfileResponse> {
  const token = getToken();
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load profile");
  }

  const user = await response.json();

  return {
    user,
    identity: null,
    roadmap: null,
    resources: null,
    reflections: [],
  };
}
