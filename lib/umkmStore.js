// localStorage store — merges mock data with user submissions
// ponytail: no Supabase yet. When Supabase is added, replace this module with an API client.

const KEY = "infoumkms";

import { mockUmkm } from "./data";

export function getAllUmkm() {
  if (typeof window === "undefined") return mockUmkm;
  const raw = localStorage.getItem(KEY);
  const user = raw ? JSON.parse(raw) : [];
  return [...user, ...mockUmkm.filter((m) => !user.find((u) => u.nama === m.nama))];
}

export function addUmkm(data) {
  const raw = localStorage.getItem(KEY);
  const user = raw ? JSON.parse(raw) : [];
  user.push({ ...data, id: `user-${Date.now()}` });
  localStorage.setItem(KEY, JSON.stringify(user));
  return data;
}
