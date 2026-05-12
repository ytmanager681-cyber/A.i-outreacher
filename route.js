import axios from "axios";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const niche = searchParams.get("niche") || "finance";
  
  try {
    const response = await axios.get("https://www.youtube.com/results", {
      params: { search_query: niche, sp: "CAM%3D" },
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    
    const channels = [];
    const matches = response.data.match(/"channelId":"([^"]+)"/g);
    if (matches) {
      const seen = new Set();
      matches.slice(0, 10).forEach(m => {
        const id = m.split(`"`)[3];
        if (!seen.has(id)) {
          seen.add(id);
          channels.push({ name: "Channel " + id.substring(0, 6), url: "https://youtube.com/channel/" + id });
        }
      });
    }
    
    return new Response(JSON.stringify({ channels }), { headers: { "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
}
