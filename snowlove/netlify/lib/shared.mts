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

/* Links das ofertas da Celetus, um por preço (em centavos). O site acrescenta ?src=<id do presente>. */
export const CELETUS_OFFERS: Record<number, string> = {
  1990: "", // presente sem extras
  2480: "", // 1 extra
  2970: "", // 2 extras
  3280: "", // 3 ou mais extras
};

export function checkoutUrl(amount: number, id: string) {
  const base = Netlify.env.get(`CELETUS_OFERTA_${amount}`) || CELETUS_OFFERS[amount];
  if (!base) return "";
  const u = new URL(base);
  u.searchParams.set("src", id);
  u.searchParams.set("sck", id);
  return u.toString();
}

export type Gift = {
  id: string;
  status: "pending" | "paid";
  createdAt: string;
  paidAt?: string;
  email: string;
  amount: number;
  extras: string[];
  payUrl?: string;
  orderId?: string;
  data: {
    preset: string; to: string; from: string; cover: string; letter: string; signoff: string;
    photos: { key: string; caption: string }[];
    music: { type: "track"; id: string } | { type: "youtube"; url: string } | null;
    voiceKey: string | null; openAt: string | null; voucher: { title: string; detail: string } | null;
  };
};

/* Marca como pago a partir da mensagem "Compra aprovada" do webhook da Celetus. */
export async function applyCeletus(msg: any): Promise<boolean> {
  if (!msg || typeof msg !== "object") return false;
  const approved = msg.event_type === "ApprovedPurchase" || String(msg.order_status).toLowerCase() === "approved";
  if (!approved) return false;
  const tp = msg.trackingParameters || msg.tracking_parameters || {};
  const id = [tp.src, tp.sck].find((v) => typeof v === "string" && /^[A-Za-z0-9]{8,32}$/.test(v));
  if (!id) return false;
  const store = gifts();
  const g = (await store.get(id, { type: "json" })) as Gift | null;
  if (!g) return false;
  // Confere o valor pago, para ninguém usar o link da oferta mais barata num presente com extras.
  let paid = Math.round(parseFloat(String(msg.charge?.amount ?? "")) * 100);
  if (!(paid > 0) && Array.isArray(msg.items)) paid = Math.round(msg.items.reduce((t: number, i: any) => t + (Number(i?.amount) || 0) * (Number(i?.quantity) || 1), 0) * 100);
  if (!(paid >= g.amount - 1)) {
    console.warn("valor pago menor que o esperado", id, paid, g.amount);
    return false;
  }
  if (g.status !== "paid") {
    g.status = "paid"; g.paidAt = new Date().toISOString(); g.orderId = String(msg.order_code || msg.order_id || "");
    await store.setJSON(id, g);
  }
  return true;
}
