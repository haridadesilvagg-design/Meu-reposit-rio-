import { getStore } from "@netlify/blobs";

export const gifts = () => getStore({ name: "gifts", consistency: "strong" });
export const media = () => getStore("media");

export const PRESETS: Record<string, { monogram: boolean }> = {
  "xmas-north-pole-letter": { monogram: true },
  "xmas-snow-globe": { monogram: false },
  "xmas-frost-window": { monogram: false },
  "xmas-golden-star": { monogram: false },
  "love-red-rose": { monogram: true },
  "love-satin-letter": { monogram: true },
  "birthday-balloon": { monogram: false },
  "thanks-bouquet": { monogram: false },
};
export const MUSIC_IDS = [
  "silent_night", "winter_wonderland", "a_guid_new_year", "our_love_waltz",
  "toccata_fugue", "thankful_people", "stars_and_stripes", "happy_birthday",
];
export const EXTRA_IDS = ["morePhotos", "voice", "youtube", "openAt", "voucher"];

export function priceCents(extras: string[]) {
  const n = extras.length;
  const ex = n >= 3 ? Math.min(n * 490, 1290) : n * 490;
  return 1990 + ex;
}

const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
export function newId(len = 14) {
  const b = crypto.getRandomValues(new Uint8Array(len));
  return Array.from(b, (x) => ALPHA[x % ALPHA.length]).join("");
}

export const json = (data: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });

export function mpBase() {
  const override = Netlify.env.get("MP_API_BASE"); // só para testes locais
  return (override || "https://api.mercadopago.com").replace(/\/$/, "");
}
export const mpToken = () => Netlify.env.get("MP_ACCESS_TOKEN") || "";

export async function mpGet(path: string) {
  const r = await fetch(`${mpBase()}${path}`, { headers: { Authorization: `Bearer ${mpToken()}`, Accept: "application/json" } });
  if (!r.ok) { console.error("Mercado Pago GET falhou", path, r.status); return null; }
  return r.json();
}

export type Gift = {
  id: string;
  status: "pending" | "paid";
  createdAt: string;
  paidAt?: string;
  email: string;
  amount: number;
  extras: string[];
  preferenceId?: string;
  payUrl?: string;
  paymentId?: string;
  data: {
    preset: string; to: string; from: string; cover: string; letter: string; signoff: string;
    photos: { key: string; caption: string }[];
    music: { type: "track"; id: string } | { type: "youtube"; url: string } | null;
    voiceKey: string | null; openAt: string | null; voucher: { title: string; detail: string } | null;
  };
};

/* Marca como pago a partir de um pagamento do Mercado Pago, sempre lido da API com o nosso token. */
export async function applyPayment(pay: any): Promise<boolean> {
  if (!pay || pay.status !== "approved") return false;
  const id = typeof pay.external_reference === "string" ? pay.external_reference : "";
  if (!/^[A-Za-z0-9]{8,32}$/.test(id)) return false;
  const store = gifts();
  const g = (await store.get(id, { type: "json" })) as Gift | null;
  if (!g) return false;
  const paid = Math.round(Number(pay.transaction_amount) * 100);
  if (pay.currency_id !== "BRL" || !(paid >= g.amount)) {
    console.warn("pagamento não confere", id, pay.id, paid, g.amount, pay.currency_id);
    return false;
  }
  if (g.status !== "paid") {
    g.status = "paid"; g.paidAt = new Date().toISOString(); g.paymentId = String(pay.id);
    await store.setJSON(id, g);
  }
  return true;
}
