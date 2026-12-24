export function attachRefresh(target, listener) {
  const handler = listener;
  target.addEventListener("refresh", handler);
  return () => {
    target.removeEventListener("refresh", handler);
  };
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  return () => clock.clearInterval(timer);
}

export async function collectOrders(db, ids) {
  const fetched = await db.findMany({ ids });
  const map = new Map();
  for (const item of fetched) {
    map.set(item.id, item);
  }
  return ids.map(id => map.get(id));
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.textContent = label;
}
