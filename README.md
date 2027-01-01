# Lộ trình IELTS 7.0

App học tiếng Anh cá nhân (PWA): bài test xếp lớp, lộ trình 6 bậc Beginner → Advanced (A1 → C1, IELTS 7.0), flashcard từ vựng lặp lại ngắt quãng, 30 chủ điểm ngữ pháp, trợ lý AI luyện nói (Claude) và bài thi lên bậc.

- Chạy hoàn toàn trên trình duyệt, không cần máy chủ. Tiến độ lưu trong trình duyệt (localStorage), có sao lưu/khôi phục bằng file JSON.
- Phần AI dùng API key Claude của người dùng, nhập trong Cài đặt; key chỉ lưu trên thiết bị và chỉ gửi tới api.anthropic.com.
- Lộ trình 150 bài ngắn (6 bậc, mỗi bậc 5 chặng, mỗi chặng 5 bài). Câu hỏi do `gen.js` ghép mới ở mỗi lượt, tránh câu vừa gặp; câu sai được hỏi lại bằng dạng khác.
- Nội dung bài học nằm trong `data.js`, `bank.js`, `pre.js` (bậc Pre-Intermediate), logic trong `app.js`, gọi AI trong `ai.js`.
- `vendor/anthropic.js` là bản đóng gói của `@anthropic-ai/sdk@1.17.0`.

Cài lên điện thoại: mở link bằng Safari (iPhone) rồi "Thêm vào MH chính", hoặc Chrome (Android) rồi "Cài đặt ứng dụng".
