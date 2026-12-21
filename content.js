const AD_SRC = /doubleclick\.net|googlesyndication\.com|googleadservices\.com|adservice\.google/;

function sweep(root = document) {
  root.querySelectorAll("iframe").forEach((f) => {
    if (AD_SRC.test(f.src)) {
      // ẩn cả khung bọc ngoài nếu nó chỉ chứa quảng cáo
      (f.closest("ins, div[id*='ad'], div[class*='ad']") || f).style.display = "none";
    }
  });
}

new MutationObserver(() => sweep()).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
document.addEventListener("DOMContentLoaded", () => sweep());
