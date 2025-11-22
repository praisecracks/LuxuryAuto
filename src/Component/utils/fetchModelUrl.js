// utils/fetchModelUrl.js
export async function getModelUrlFromApi(apiUrl) {
  try {
    const res = await fetch(apiUrl);
    if (!res.ok) {
      throw new Error(`API responded ${res.status}`);
    }
    const data = await res.json();

    // EXAMPLE: adapt to the real API shape. Must pick the direct .glb/.gltf URL.
    const candidate = data.model_urls?.glb || data.download_url || data.assets?.[0]?.glb;
    if (!candidate || !candidate.endsWith(".glb") && !candidate.endsWith(".gltf")) {
      throw new Error("No GLB/Gltf URL found in API response.");
    }
    return candidate;
  } catch (err) {
    console.error("Model fetch error:", err);
    return null;
  }
}
