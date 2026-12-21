// Khi đang xem video: tua nhanh quảng cáo cho hết và tự bấm "Bỏ qua".
const SKIP_SELECTORS = [
  ".ytp-skip-ad-button",
  ".ytp-ad-skip-button",
  ".ytp-ad-skip-button-modern",
  ".ytp-ad-skip-button-container button",
  ".ytp-ad-overlay-close-button",
].join(",");

let inAd = false;
let prevMuted = false;
let prevRate = 1;

function handleAd() {
  const player = document.querySelector("#movie_player");
  const video = player && player.querySelector("video.html5-main-video");
  if (!player || !video) return;

  if (player.classList.contains("ad-showing")) {
    if (!inAd) {
      inAd = true;
      prevMuted = video.muted;
      prevRate = video.playbackRate;
    }

    video.muted = true;
    video.playbackRate = 16; // dự phòng nếu không tua được

    // Tua tới cuối quảng cáo
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = video.duration;
    }

    // Bấm "Bỏ qua" nếu có nút
    document.querySelectorAll(SKIP_SELECTORS).forEach((btn) => btn.click());
  } else if (inAd) {
    // Hết quảng cáo: trả lại âm thanh và tốc độ cũ
    inAd = false;
    video.muted = prevMuted;
    video.playbackRate = prevRate;
  }
}

setInterval(handleAd, 100);
