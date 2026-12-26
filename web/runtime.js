export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => {
    target.removeEventListener("refresh", listener);
  };
}

export function startTicker(clock, callback) {
  const timerId = clock.setInterval(callback, 1000);
  return () => {
    clock.clearInterval(timerId);
  };
}

export async function collectOrders(db, ids) {
  if (Array.isArray(ids) && ids.length === 0) return [];
  if (Array.isArray(ids) && typeof db.findMany === "function") {
    const _csRows = await db.findMany({ ids: ids });
    const _csById = new Map(_csRows.map(_csRow => [_csRow.id, _csRow]));
    const results = [];
    for (const id of ids) {
      if (_csById.has(id)) {
        results.push(_csById.get(id));
      } else {
        results.push(await db.findUnique({ id }));
      }
    }
    return results;
  }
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
  element.textContent = label;
}
