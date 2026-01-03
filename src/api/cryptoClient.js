export async function fetchWithFallback(
  urls,
  { timeout = 8000, retries = 1 } = {}
) {
  for (const url of urls) {
    for (let attempt = 0; attempt <= retries; attempt++) {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), timeout);

      try {
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(id);

        if (res.status === 429) {
          console.warn("⏳ Rate limited, backing off...");
          await new Promise((r) => setTimeout(r, 1200));
          continue;
        }

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      } catch (err) {
        clearTimeout(id);
        if (attempt === retries) {
          console.warn(`❌ Provider failed: ${url}`);
        }
      }
    }
  }

  throw new Error("All providers failed");
}
