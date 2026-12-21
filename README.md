# Simple AdBlock

Extension Chrome (Manifest V3) chặn quảng cáo banner.

## Tính năng

- Chặn request tới các mạng quảng cáo (Google Ads, DoubleClick, ...) bằng `declarativeNetRequest`.
- Ẩn các khung quảng cáo còn sót lại bằng CSS và content script.

## Cài đặt (Load unpacked)

1. Mở `chrome://extensions`.
2. Bật **Developer mode**.
3. Bấm **Load unpacked** và chọn thư mục của repo này.
4. Sau khi sửa code, bấm nút reload trên thẻ extension rồi F5 lại trang.

## Cấu trúc

| File | Vai trò |
| --- | --- |
| `manifest.json` | Khai báo extension |
| `rules.json` | Danh sách domain quảng cáo bị chặn |
| `content.css` | Selector ẩn khung quảng cáo |
| `content.js` | Dọn quảng cáo chèn động vào trang |
| `youtube.css` | Ẩn quảng cáo tĩnh trên YouTube |
| `youtube.js` | Tự bấm "Bỏ qua" và tua quảng cáo video trên YouTube |

## Thêm domain cần chặn

Thêm một rule mới vào `rules.json` với `id` không trùng và `urlFilter` dạng `||ten-mien.com^`.

## License

MIT, xem [LICENSE](LICENSE).
