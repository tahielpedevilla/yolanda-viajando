import axios from "axios";

export async function getLatestVideos() {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const channelId = process.env.YOUTUBE_CHANNEL_ID;

    const accessToken =
      "Bearer ya29.a0Ad52N3-AN7MmVIimS9HWja1NMWI9iESg2PEOxVEais3OD_gQCCLrBxcZHW5_b7gNT0e9xQlewanqqlhAhNSI87ymaRwEXBbWhYgJAg-20aa7Dh_Hv5uYHSzqsCsOCT23NsEQ7QITlaqberZ3ig6eiqDRfoF__FHwrRPbaCgYKAbQSARMSFQHGX2MiF_MQ9pgx-nSM_OHKDIVOmg0171";

    const response = await fetch(
      `https://youtube.googleapis.com/youtube/v3/search?part=snippet&&maxResults=25&type=video&order=date&key=${apiKey}&channelId=${channelId}`
    );

    const json = await response.json();
    const { items } = json;

    const filtered = [];

    for (let i = 0; filtered.length < 3; i++) {
      const isShort = await is_short(items[i].id.videoId);

      if (!isShort) {
        filtered.push(items[i]);
      }
    }

    return filtered;
  } catch (err) {
    return [];
  }
}

async function is_short(id) {
  try {
    const url = `https://www.youtube.com/shorts/${id}`;
    const response = await axios.head(url);
    const path = response.request.path;
    return path.includes("/shorts/");
  } catch (e) {
    return false;
  }
}
