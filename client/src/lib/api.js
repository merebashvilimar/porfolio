export async function fetchContent() {
  const res = await fetch('/api/content');
  if (!res.ok) throw new Error(`Content request failed: ${res.status}`);
  return res.json();
}
