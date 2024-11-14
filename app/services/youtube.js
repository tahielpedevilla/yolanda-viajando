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

    const filtered = [];

    for (let i = 0; filtered.length < 3; i++) {
      const isShort = await is_short(items[i].id.videoId);

      if (!isShort) {
        filtered.push(items[i]);
      }

      console.log({isShort});
    }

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
