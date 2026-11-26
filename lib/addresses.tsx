"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import type { Address } from "@/lib/store";
import { useAuth } from "./auth";

export type SavedAddress = Address & { id: string; label?: string; primary?: boolean };

type Ctx = {
  ready: boolean;
  list: SavedAddress[];
  primary?: SavedAddress;
  add: (a: Omit<SavedAddress, "id">) => SavedAddress;
  update: (id: string, a: Partial<Address> & { label?: string }) => void;
  remove: (id: string) => void;
  setPrimary: (id: string) => void;
};

const AddressContext = createContext<Ctx | null>(null);
const KEY = "cgi-sports.addresses.v1";

export function AddressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [list, setList] = useState<SavedAddress[]>([]);
  const [ready, setReady] = useState(false);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const key = user ? `${KEY}.${user.id}` : KEY;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      setList(raw ? (JSON.parse(raw) as SavedAddress[]).slice(0, 8) : []);
    } catch { setList([]); }
    setLoadedKey(key);
    setReady(true);
  }, [key]);
  useEffect(() => { if (ready && loadedKey === key) localStorage.setItem(key, JSON.stringify(list)); }, [list, key, loadedKey, ready]);

  const value = useMemo<Ctx>(() => ({
    ready, list,
    primary: list.find((a) => a.primary) ?? list[0],
    add: (a) => {
      const item: SavedAddress = { ...a, id: `addr_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}` };
      setList((prev) => {
        const next = [...prev, item].slice(0, 8);
        if (!next.some((x) => x.primary)) next[0] = { ...next[0], primary: true };
        return next;
      });
      return item;
    },
    update: (id, a) => setList((prev) => prev.map((x) => (x.id === id ? { ...x, ...a } : x))),
    remove: (id) => setList((prev) => {
      const next = prev.filter((x) => x.id !== id);
      if (next.length && !next.some((x) => x.primary)) next[0] = { ...next[0], primary: true };
      return next;
    }),
    setPrimary: (id) => setList((prev) => prev.map((x) => ({ ...x, primary: x.id === id }))),
  }), [ready, list]);

  return <AddressContext.Provider value={value}>{children}</AddressContext.Provider>;
}

export const useAddresses = () => {
  const c = useContext(AddressContext);
  if (!c) throw new Error("useAddresses harus dipakai di dalam AddressProvider");
  return c;
};

export const emptyAddress: Address = { name: "", phone: "", street: "", district: "", city: "", postal: "" };
