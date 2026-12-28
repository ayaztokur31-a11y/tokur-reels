
const videoList = document.getElementById("video-list");

document.getElementById("video-count").textContent =
  TOKUR_VIDEOS.length + " video yayınlandı";

TOKUR_VIDEOS.forEach(video => {
  const card = document.createElement("div");
  card.className = "video-card";

  const player = document.createElement("video");
  player.src = video.file;
  player.controls = true;
  player.playsInline = true;
  player.preload = "metadata";

  const title = document.createElement("h3");
  title.textContent = video.title;

  const description = document.createElement("p");
  description.textContent = video.description || "";

  card.appendChild(player);
  card.appendChild(title);
  card.appendChild(description);

  videoList.appendChild(card);
});
