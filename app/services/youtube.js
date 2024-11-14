import axios from "axios";

export async function getLatestVideos() {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const channelId = process.env.YOUTUBE_CHANNEL_ID;

    const response = await fetch(
      `https://youtube.googleapis.com/youtube/v3/search?part=snippet&&maxResults=60&type=video&order=date&key=${apiKey}&channelId=${channelId}`
    );

    const json = await response.json();

    const { items } = json;

    const results = await Promise.all(
      items.map(async (item) => {
        const isShort = await is_short(item.id.videoId);
        return isShort ? null : item;
      })
    );

    const filtered = results.filter(item => item !== null).slice(0, 3);
    return filtered;
  } catch (err) {
    console.error(err);
    return err;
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
