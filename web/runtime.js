export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => { target.removeEventListener("refresh", listener); };
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  return () => clock.clearInterval(timer);
}

export async function collectOrders(db, ids) {
  const rows = await db.findMany({ where: { id: { in: ids } } });
  const map = new Map(rows.map(row => [row.id, row]));
  return ids.map(id => map.get(id) ?? null);
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.innerHTML = label;
}
