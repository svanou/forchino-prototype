import type { Order, ReleaseState, Reservation } from "../types";
import { SEED_SOLD_BY_STATE } from "../data/drop-seed";

/** Pure inventory maths, shared by the storefront, checkout and studio. */
export function inventorySnapshot(args: {
  total: number;
  state: ReleaseState;
  sessionOrders: Order[];
  reservations: Reservation[];
  now?: number;
}) {
  const now = args.now ?? Date.now();
  const seedSold = SEED_SOLD_BY_STATE[args.state];
  const sessionSold = args.sessionOrders.filter((o) => o.payment === "paid" && o.editionNumber).length;
  const sold = Math.min(args.total, seedSold + sessionSold);
  const reserved = args.reservations.filter((r) => r.status === "active" && r.expiresAt > now).length;
  const available = Math.max(0, args.total - sold - reserved);
  return { total: args.total, sold, reserved, available, seedSold, sessionSold };
}

export type InventorySnapshot = ReturnType<typeof inventorySnapshot>;

export function isPurchasable(state: ReleaseState) {
  return state === "public" || state === "last-three" || state === "payment-failure" || state === "success" || state === "private";
}
