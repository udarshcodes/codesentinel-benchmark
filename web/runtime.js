export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => target.removeEventListener("refresh", listener);
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  return () => clock.clearInterval(timer);
}

export async function collectOrders(db, ids) {
  const records = await db.findMany({ ids });
  const recordMap = new Map();
  for (const rec of records) {
    recordMap.set(rec.id, rec);
  }
  return ids.map(id => recordMap.get(id));
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.textContent = label;
}
