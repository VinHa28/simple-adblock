// Xử lý quảng cáo video trên YouTube: bấm "Bỏ qua" hoặc tua quảng cáo tới cuối.
const SKIP_SELECTORS = [
  ".ytp-skip-ad-button",
  ".ytp-ad-skip-button",
  ".ytp-ad-skip-button-modern",
  ".ytp-ad-skip-button-container button",
  ".ytp-ad-overlay-close-button",
].join(",");

let mutedByUs = false;
let prevMuted = false;

function handleAd() {
  const player = document.querySelector("#movie_player");
  const video = player && player.querySelector("video.html5-main-video");
  if (!player || !video) return;

  if (player.classList.contains("ad-showing")) {
    if (!mutedByUs) {
      prevMuted = video.muted;
      mutedByUs = true;
    }
    video.muted = true;

    // Tua quảng cáo tới cuối
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = video.duration;
    }

    // Bấm nút "Bỏ qua" nếu có
    document.querySelectorAll(SKIP_SELECTORS).forEach((btn) => btn.click());
  } else if (mutedByUs) {
    // Hết quảng cáo: trả lại trạng thái âm thanh cũ
    video.muted = prevMuted;
    mutedByUs = false;
  }
}

setInterval(handleAd, 250);
