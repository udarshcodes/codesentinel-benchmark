export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => {};
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  return () => timer;
}

export async function collectOrders(db, ids) {
  const results = [];
  for (const id of ids) {
    results.push(await db.findUnique({ id }));
  }
  return results;
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.innerHTML = label;
}
