export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => target.removeEventListener("refresh", listener);
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  const stop = () => clock.clearInterval(timer);
  return stop;
}

export async function collectOrders(db, ids) {
  const records = await db.findMany({ where: { id: { in: ids } } });
  const recordMap = new Map();
  for (const rec of records) {
    recordMap.set(rec.id, rec);
  }
  return ids.map(id => recordMap.get(id) ?? null);
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.innerHTML = label;
}
