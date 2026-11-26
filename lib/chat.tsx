"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, ReactNode } from "react";
import { useAuth } from "./auth";
import { useCart } from "./cart";
import { useStore } from "./store";
import { answer, type ChatMessage, type Reply } from "./chat-engine";

type Ctx = {
  ready: boolean; messages: ChatMessage[]; typing: boolean;
  send: (text: string) => void; clear: () => void;
};
const ChatContext = createContext<Ctx | null>(null);
const KEY = "cgi-sports.chat.v2";

const greeting = (): ChatMessage => ({
  id: crypto.randomUUID(),
  from: "bot",
  text: "Halo! Saya asisten CGI Sports. Saya bisa bantu cari produk, cek stok dan ongkir, hitung voucher, sampai lacak pesanan. Ada yang bisa saya bantu?",
  at: new Date().toISOString(),
  suggestions: ["Cari sepatu lari", "Berapa ongkir ke Bandung?", "Voucher aktif", "Lacak pesanan"],
});

export function ChatProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { lines: cartLines, subtotal: cartSubtotal } = useCart();
  const { orders } = useStore();
  const [store, setStore] = useState<Record<string, ChatMessage[]>>({});
  const [hydrated, setHydrated] = useState(false);
  const [typing, setTyping] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const key = user?.email ?? "guest";
  const activeKey = useRef(key);
  const messages = hydrated ? store[key] ?? [] : [];
  const myOrders = useMemo(() => orders.filter((o) => (
    o.userId ? o.userId === user?.id : Boolean(user && o.customer?.email === user.email)
  )), [orders, user]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setStore(JSON.parse(raw) as Record<string, ChatMessage[]>);
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem(KEY, JSON.stringify(store)); }, [store, hydrated]);
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);
  useEffect(() => {
    activeKey.current = key;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyping(false);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    setStore((s) => (s[key]?.length ? s : { ...s, [key]: [greeting()] }));
  }, [key, hydrated]);

  const send = useCallback((text: string) => {
    const t = text.trim();
    if (!t) return;
    const lastBot = [...messages].reverse().find((m) => m.from === "bot");
    const reply: Reply = answer(t, {
      name: user?.name,
      cartLines,
      cartSubtotal,
      orders: myOrders,
      lastSlugs: lastBot?.products?.map((p) => p.slug) ?? [],
    });
    const at = new Date().toISOString();
    setStore((s) => ({ ...s, [key]: [...(s[key] ?? []), { id: crypto.randomUUID(), from: "user", text: t, at }] }));
    setTyping(true);
    const timer = setTimeout(() => {
      if (activeKey.current !== key) return;
      setStore((s) => ({
        ...s,
        [key]: [...(s[key] ?? []), { id: crypto.randomUUID(), from: "bot", at: new Date().toISOString(), ...reply }],
      }));
      setTyping(false);
    }, 650 + Math.random() * 550);
    timers.current.push(timer);
  }, [key, messages, user, cartLines, cartSubtotal, myOrders]);

  const clear = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyping(false);
    setStore((s) => ({ ...s, [key]: [greeting()] }));
  }, [key]);

  const value = useMemo<Ctx>(() => ({
    ready: hydrated, messages, typing, send, clear,
  }), [hydrated, messages, typing, send, clear]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export const useChat = () => {
  const c = useContext(ChatContext);
  if (!c) throw new Error("useChat harus dipakai di dalam ChatProvider");
  return c;
};

export type { ChatMessage } from "./chat-engine";
