export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => {
    target.removeEventListener("refresh", listener);
  };
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  return () => clock.clearInterval(timer);
}

export async function collectOrders(db, ids) {
  if (typeof db.findMany === "function") {
    const rows = await db.findMany({ ids });
    const map = new Map();
    for (const row of rows) {
      map.set(row.id, row);
    }
    return ids.map(id => map.get(id));
  }
  return await Promise.all(ids.map(id => db.findUnique({ id })));
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.textContent = label;
  element.innerHTML = "";
}
