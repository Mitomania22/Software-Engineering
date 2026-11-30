// ============================================================
// LAYER 1: INPUT VALIDATION
// ============================================================
function validateInput(item, qty) {
  if (typeof item !== "string" || item.trim() === "") {
    return { ok: false, error: "Item name is required." };
  }
  if (item.trim().length > 50) {
    return { ok: false, error: "Item name must be 50 characters or fewer." };
  }

  const qtyNum = Number(qty);
  if (qty === "" || qty === null || qty === undefined) {
    return { ok: false, error: "Quantity is required." };
  }
  if (!Number.isInteger(qtyNum)) {
    return { ok: false, error: "Quantity must be a whole number." };
  }
  if (qtyNum <= 0) {
    return { ok: false, error: "Quantity must be a positive whole number." };
  }
  if (qtyNum > 10000) {
    return { ok: false, error: "Quantity must be 10,000 or fewer." };
  }

  return { ok: true, item: item.trim(), qty: qtyNum };
}

// ============================================================
// LAYER 2: CORE LOGIC (case-insensitive lookup + status)
// ============================================================
function checkStock(item, qty, stockTable) {
  const key = item.toLowerCase();
  const record = stockTable.find((r) => r.item.toLowerCase() === key);

  if (!record) {
    return { status: "not-found", remaining: null, available: null };
  }

  if (record.stock === 0) {
    return { status: "out-of-stock", remaining: 0, available: 0 };
  }

  if (record.stock >= qty) {
    return {
      status: "available",
      remaining: record.stock - qty,
      available: record.stock,
    };
  }

  return { status: "partial", remaining: null, available: record.stock };
}

// ============================================================
// Sample fictional stock data
// ============================================================
const STOCK_TABLE = [
  { item: "Widget A", stock: 50 },
  { item: "Gadget B", stock: 12 },
  { item: "Gizmo C", stock: 0 },
  { item: "Doohickey D", stock: 3 },
];

// Export for browser (attach to window) — keeps file usable in <script>
if (typeof window !== "undefined") {
  window.Inventory = { validateInput, checkStock, STOCK_TABLE };
}