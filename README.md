# Sổ tay XNK

Công cụ học xuất nhập khẩu miễn phí cho người mới vào nghề logistics / khai báo hải quan.

**Dùng online:** https://tutai307.github.io/so-tay-xnk/

## Có gì

| Tab | Nội dung |
|---|---|
| Lộ trình 30 ngày | Mỗi ngày 1 việc, đánh dấu tiến độ (lưu trên trình duyệt) |
| Quy trình | 6 bước làm hàng, phân luồng, quy trình theo loại hình (SXXK, gia công, KNQ, nợ C/O…) |
| Tính thuế | Thuế NK, TTĐB, BVMT, GTGT theo Incoterms, hiện công thức từng bước |
| Tính cước | Trọng lượng tính cước air (÷6000), chuyển phát (÷5000), sea LCL (W/M) |
| Mã loại hình | Tra cứu mã theo QĐ 1357/QĐ-TCHQ + các cặp nhập–xuất |
| VNACCS/ECUS | IDA, IDB, IDC, IDD, IDA01, IDE, EDA… |
| Incoterms 2020, Chứng từ & C/O, Phí, Thuật ngữ | Tra cứu nhanh |
| Ôn tập | Câu hỏi tình huống chọn loại hình + thẻ ghi nhớ |
| Lưu ý & nguồn | Điểm đã thay đổi so với tài liệu đào tạo cũ |

## Chạy trên máy

Không cần cài đặt gì — đây là web tĩnh (HTML/CSS/JS). Vì dùng ES modules nên cần mở qua một web server:

```bash
npm start        # mở http://localhost:5173
npm test         # kiểm tra công thức tính thuế, tính cước
```

## Sửa nội dung

Toàn bộ kiến thức nằm trong [`js/knowledge-data.js`](js/knowledge-data.js). Khi quy định thay đổi, chỉ cần sửa file này.

## Lưu ý

Đây là công cụ **học tập**, không thay thế văn bản pháp luật. Luôn đối chiếu quy định hiện hành và hỏi người hướng dẫn trước khi khai báo thật.
