import { supabase } from "./supabase";

const API_URL = "https://portfolio-cms-production-f2d5.up.railway.app";

async function getAuthHeaders() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session?.access_token || ""}`,
  };
}

export async function getAbout() {
  const response = await fetch(`${API_URL}/api/about`);
  return response.json();
}

export async function getContacts() {
  const response = await fetch(`${API_URL}/api/contacts`);
  return response.json();
}

export async function getHero() {
  const response = await fetch(`${API_URL}/api/hero`);
  return response.json();
}

export async function getProfiles() {
  const response = await fetch(`${API_URL}/api/profiles`);
  return response.json();
}

export async function getProjects() {
  const response = await fetch(`${API_URL}/api/projects`);
  return response.json();
}

export async function getSkills() {
  const response = await fetch(`${API_URL}/api/skills`);
  return response.json();
}

export async function getMyRole() {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_URL}/api/admin/me`, {
    headers,
  });

  return response.json();
}

export async function getAdminAccess() {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_URL}/api/admin/admin-only`, {
    headers,
  });

  return response.json();
}

export async function getManagementAccess() {
  const headers = await getAuthHeaders();

  const response = await fetch(`${API_URL}/api/admin/management`, {
    headers,
  });

  return response.json();
}