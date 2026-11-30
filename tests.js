(function runTests() {
  if (!window.Inventory) {
    console.error("Inventory library not loaded — tests cannot run.");
    return;
  }
  const { validateInput, checkStock, STOCK_TABLE } = window.Inventory;

  function run(item, qty) {
    const v = validateInput(item, qty);
    if (!v.ok) return { error: v.error };
    const r = checkStock(v.item, v.qty, STOCK_TABLE);
    return r;
  }

  const cases = [
    ["Widget A", "10",  "available", 40],
    ["Gadget B", "12",  "available", 0],
    ["Gadget B", "13",  "partial",   null],
    ["Gizmo C",  "1",   "out-of-stock", 0],
    ["Nonexistent", "5","not-found", null],
    ["Widget A", "0",   "ERROR",     null],
    ["Widget A", "-3",  "ERROR",     null],
    ["Widget A", "2.5", "ERROR",     null],
    ["widget a", "5",   "available", 45],
    ["Widget A", "10",  "available", 40], // repeated
  ];

  let pass = 0;
  cases.forEach(([item, qty, expectedStatus, expectedRemaining], i) => {
    const r = run(item, qty);
    const status = r.error ? "ERROR" : r.status;
    const remaining = r.remaining ?? null;
    const ok = status === expectedStatus && remaining === expectedRemaining;
    if (ok) pass++;
    console.log(
      `${ok ? "PASS" : "FAIL"} | case ${i + 1} | ${item}, ${qty} → ${status}` +
      (remaining !== null ? `, remaining=${remaining}` : "")
    );
  });
  console.log(`\n${pass}/${cases.length} passed`);
})();