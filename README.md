# Trading Risk Calculator (PWA)

Ứng dụng máy tính ký quỹ cho Futures, chạy trên trình duyệt máy tính và điện thoại.

## Chạy thử trên máy tính

PWA cần được mở qua `localhost` hoặc HTTPS (không mở trực tiếp bằng `file://`).

Nếu đã cài Python:
```bash
python -m http.server 8000
```
Sau đó mở `http://localhost:8000`.

## Đưa lên Internet để cài trên điện thoại

1. Tạo một repository GitHub mới.
2. Tải toàn bộ nội dung thư mục này lên repository.
3. Vào **Settings → Pages**.
4. Chọn nhánh `main`, thư mục `/(root)`, rồi lưu.
5. Mở địa chỉ HTTPS GitHub Pages được cấp.

Có thể dùng Netlify: kéo thả thư mục dự án lên trang triển khai thủ công của Netlify.

## Cài lên thiết bị

- Android/Chrome: mở trang HTTPS, chọn menu trình duyệt → **Install app** hoặc **Add to Home screen**.
- iPhone/iPad/Safari: mở trang HTTPS → nút Share → **Add to Home Screen**.
- Máy tính Chrome/Edge: dùng biểu tượng cài đặt trên thanh địa chỉ hoặc menu **Install app**.

## Công thức

Gọi:
- `L`: mức lỗ tối đa (USDT)
- `m`: tỷ lệ giá đi ngược (%)
- `f`: phí mỗi chiều (%)
- `x`: đòn bẩy

Ước tính:
- Giá trị vị thế = `L / (m/100 + 2*f/100)`
- Tiền ký quỹ = `Giá trị vị thế / x`

Phí được ước tính trên cùng giá trị vị thế cho cả hai chiều. Mô hình chưa tính phí vốn, trượt giá, funding, mức ký quỹ duy trì và quy tắc thanh lý riêng của từng sàn. Luôn kiểm tra lại với thông số hợp đồng và phí thực tế của sàn.
