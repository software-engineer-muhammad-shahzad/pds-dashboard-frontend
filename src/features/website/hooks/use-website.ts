"use client";

import { useSyncExternalStore } from "react";
import * as repository from "../api/website-repository";
import { seed } from "../seed";
import type { SectionData } from "../types";

type State = { data: Record<string, SectionData>; status: "loading" | "ready" | "error" };

const initialState: State = { data: seed, status: "loading" };
let state = initialState;
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function refresh() {
  try {
    const data = { ...seed };
    for (const [key, saved] of Object.entries(await repository.loadSaved())) {
      data[key] = Array.isArray(saved) ? saved : { ...seed[key], ...saved };
    }
    setState({ data, status: "ready" });
  } catch {
    setState({ data: seed, status: "error" });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) void refresh();
  return () => {
    listeners.delete(listener);
  };
}

export function useWebsite() {
  return useSyncExternalStore(subscribe, () => state, () => initialState);
}

export async function saveSection(key: string, data: SectionData) {
  await repository.saveSection(key, data);
  await refresh();
}
