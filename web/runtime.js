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
    const records = await db.findMany({ ids });
    const map = new Map();
    for (const rec of records) {
      map.set(rec.id, rec);
    }
    return ids.map(id => map.get(id));
  } else {
    const promises = ids.map(id => db.findUnique({ id }));
    const results = await Promise.all(promises);
    return results;
  }
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.textContent = label;
}
