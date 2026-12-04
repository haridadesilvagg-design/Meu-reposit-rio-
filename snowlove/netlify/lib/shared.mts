import { getStore } from "@netlify/blobs";

export const gifts = () => getStore({ name: "gifts", consistency: "strong" });
export const media = () => getStore("media");
export const checkouts = () => getStore({ name: "checkouts", consistency: "strong" });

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

export function pagbankBase() {
  const override = Netlify.env.get("PAGBANK_API_BASE"); // só para testes locais
  if (override) return override.replace(/\/$/, "");
  return (Netlify.env.get("PAGBANK_ENV") || "production").toLowerCase() === "sandbox"
    ? "https://sandbox.api.pagseguro.com"
    : "https://api.pagseguro.com";
}

export type Gift = {
  id: string;
  status: "pending" | "paid";
  createdAt: string;
  paidAt?: string;
  email: string;
  amount: number;
  extras: string[];
  checkoutId?: string;
  payUrl?: string;
  orderId?: string;
  data: {
    preset: string; to: string; from: string; cover: string; letter: string; signoff: string;
    photos: { key: string; caption: string }[];
    music: { type: "track"; id: string } | { type: "youtube"; url: string } | null;
    voiceKey: string | null; openAt: string | null; voucher: { title: string; detail: string } | null;
  };
};

/* Marca como pago a partir de um objeto de pedido do PagBank (webhook ou consulta). */
export async function applyOrder(order: any): Promise<boolean> {
  if (!order || typeof order !== "object") return false;
  const charges: any[] = Array.isArray(order.charges) ? order.charges : [];
  const paid = charges.some((c) => String(c?.status).toUpperCase() === "PAID");
  if (!paid) return false;
  let id: string | null = typeof order.reference_id === "string" ? order.reference_id : null;
  const store = gifts();
  let g = id ? ((await store.get(id, { type: "json" })) as Gift | null) : null;
  if (!g && typeof order.checkout?.id === "string") {
    const map = await checkouts().get(order.checkout.id);
    if (map) { id = map; g = (await store.get(map, { type: "json" })) as Gift | null; }
  }
  if (!g || !id) return false;
  const paidAmount = charges.filter((c) => String(c?.status).toUpperCase() === "PAID")
    .reduce((s, c) => s + (Number(c?.amount?.value) || 0), 0);
  if (paidAmount && paidAmount < g.amount) {
    console.warn("valor pago menor que o esperado", id, paidAmount, g.amount);
    return false;
  }
  if (g.status !== "paid") {
    g.status = "paid"; g.paidAt = new Date().toISOString(); g.orderId = order.id;
    await store.setJSON(id, g);
  }
  return true;
}
