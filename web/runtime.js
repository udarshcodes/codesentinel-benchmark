export function attachRefresh(target, listener) {
  target.addEventListener("refresh", listener);
  return () => {
    if (typeof target.removeEventListener === "function") {
      target.removeEventListener("refresh", listener);
    }
  };
}

export function startTicker(clock, callback) {
  const timer = clock.setInterval(callback, 1000);
  return () => {
    if (typeof clock.clearInterval === "function") {
      clock.clearInterval(timer);
    }
  };
}

export async function collectOrders(db, ids) {
  if (!Array.isArray(ids) || ids.length === 0) {
    return [];
  }
  // Use bulk fetch if available to avoid N+1 queries
  if (typeof db.findMany === "function") {
    const many = await db.findMany({ ids });
    if (Array.isArray(many)) {
      const map = new Map();
      many.forEach(item => map.set(item.id, item));
      return ids.map(id => map.get(id));
    }
    // If bulk fetch didn't return an array, fall back to parallel single fetches
  }
  // Fallback to individual queries using Promise.all to parallelize
  const promises = ids.map(id => db.findUnique({ id }));
  const results = await Promise.all(promises);
  return results;
}

export function updatePanel(panel, state) {
  panel.classList.add("panel-active");
  panel.classList.toggle("panel-" + state);
}

export function renderNotice(element, label) {
  element.textContent = label;
}
