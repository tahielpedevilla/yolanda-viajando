export async function getLatestVideos() {
  const maxResults = 3;
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/search?channelId=${channelId}&key=${apiKey}&part=snippet,id&type=video&order=date&maxResults=${maxResults}`
  );

  const json = await response.json();

  return json.items;
}
