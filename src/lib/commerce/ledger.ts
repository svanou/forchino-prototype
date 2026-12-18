/**
 * A minimal inventory ledger illustrating the rules a production server would
 * enforce inside a database transaction:
 *   available = total − sold − active reservations
 *   a reservation is granted only if available > 0 (atomic check-and-decrement)
 *   expired reservations return to stock
 * Used by the "last piece" race simulation.
 */
export class InventoryLedger {
  private holds = new Map<string, { expiresAt: number; status: "active" | "expired" | "converted" }>();
  constructor(
    public total: number,
    public sold: number,
  ) {}

  get reserved() {
    return [...this.holds.values()].filter((h) => h.status === "active").length;
  }
  get available() {
    return this.total - this.sold - this.reserved;
  }

  reserve(who: string, now: number, ttl: number) {
    if (this.available <= 0) return { ok: false as const, reason: "no unreserved stock" };
    this.holds.set(who, { expiresAt: now + ttl, status: "active" });
    return { ok: true as const, editionNumber: this.sold + this.reserved };
  }

  expire(who: string) {
    const h = this.holds.get(who);
    if (h && h.status === "active") h.status = "expired";
  }

  confirm(who: string) {
    const h = this.holds.get(who);
    if (!h || h.status !== "active") return { ok: false as const, reason: "reservation no longer valid" };
    h.status = "converted";
    this.sold += 1;
    return { ok: true as const };
  }
}
