"use client";

import { useSyncExternalStore } from "react";
import * as repository from "../api/content-repository";
import type { Content, ContentInput } from "../types";

type State = {
  items: Content[];
  status: "loading" | "ready" | "error";
};

const initialState: State = { items: [], status: "loading" };
let state = initialState;
const listeners = new Set<() => void>();

function setState(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function refresh() {
  try {
    setState({ items: await repository.listContents(), status: "ready" });
  } catch {
    setState({ items: [], status: "error" });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) void refresh();
  return () => {
    listeners.delete(listener);
  };
}

export function useContents() {
  return useSyncExternalStore(subscribe, () => state, () => initialState);
}

export async function createContent(input: ContentInput) {
  await repository.createContent(input);
  await refresh();
}

export async function updateContent(existing: Content, input: ContentInput) {
  await repository.updateContent(existing, input);
  await refresh();
}

export async function deleteContent(id: string) {
  await repository.deleteContent(id);
  await refresh();
}
