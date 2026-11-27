// Learning content. Keep entries short and factual; cite the governing document in SOURCES.
// When a regulation changes, update here — the UI renders everything from this file.

// ---------- 30-day roadmap (docs/customs staff, beginner) ----------
export const ROADMAP = [
  { week: 'Tuần 1 — Nền tảng: chứng từ & Incoterms', days: [
    'Đọc bộ chứng từ nhập: Hợp đồng, Invoice, Packing list, B/L, A/N, D/N, C/O. Mỗi loại ghi 1 câu "nó dùng để làm gì".',
    'Lấy 1 bộ chứng từ thật ở công ty: đối chiếu tên hàng, số lượng, trọng lượng, trị giá giữa Invoice – P/L – B/L.',
    'Phân biệt Master B/L và House B/L: ai phát hành, shipper/consignee trên mỗi bill là ai.',
    'Học 11 điều kiện Incoterms 2020 theo 4 nhóm E-F-C-D. Làm tab "Ôn tập" 2 lần.',
    'Với 1 lô hàng thật: Incoterms là gì → bên nào trả cước, mua bảo hiểm → trị giá tính thuế cần cộng gì.',
    'Học các loại phí: THC, CIC, D/O, Handling, CFS, BAF, PSS, DEM/DET/Storage. Đọc 1 Debit Note thật.',
    'Ôn tập tuần + ghi 5 câu hỏi để hỏi mentor.',
  ]},
  { week: 'Tuần 2 — Loại hình & quy trình khai báo', days: [
    'Học nhóm loại hình kinh doanh: A11, A12, A41, A42, A31, B11, B13.',
    'Học SXXK (E31 → E62) và gia công (E21 → E52; ngược: E82 → E41): khái niệm, định mức, thuế.',
    'Học DNCX (E11, E13, E15, E42) và tạm nhập/tái xuất (G11–G13, G21–G24, G51, G61).',
    'Học quy trình 6 bước: nhận chứng từ → khai nháp → khai chính thức → phân luồng → vận tải lấy hàng → chốt chi phí.',
    'Học nghiệp vụ VNACCS: IDA/IDB/IDC, IDD → IDA01 → IDE (và EDA… cho hàng xuất).',
    'Ngồi cạnh người khai ECUS 1 buổi: ghi lại các màn hình, chỉ tiêu hay sai.',
    'Ôn tập tuần + tự chọn loại hình cho 5 tình huống trong tab "Ôn tập".',
  ]},
  { week: 'Tuần 3 — Thuế, HS code, C/O', days: [
    'Công thức thuế: trị giá tính thuế → NK → TTĐB → BVMT → GTGT. Làm 5 bài ở tab "Tính thuế".',
    'Cách tra biểu thuế: thuế suất ưu đãi (MFN), ưu đãi đặc biệt (FTA), thông thường.',
    'HS code: 6 quy tắc phân loại, đọc chú giải chương. Tra thử HS cho 5 mặt hàng của công ty.',
    'C/O: form D, E, AK, AJ, EUR.1, CPTPP… Khi nào được hưởng ưu đãi; quy trình nợ C/O & hoàn thuế.',
    'Kiểm tra chuyên ngành: mặt hàng nào cần giấy phép / kiểm tra chất lượng (ví dụ thép, thực phẩm, máy móc cũ).',
    'Tính cước: trọng lượng tính cước air (/6000), chuyển phát (/5000), sea LCL (W/M).',
    'Ôn tập tuần + nhờ mentor chấm 1 tờ khai nháp bạn tự nhập.',
  ]},
  { week: 'Tuần 4 — Làm thật có kèm', days: [
    'Tự khai nháp IDA 1 lô A11/A12 đơn giản, mentor kiểm tra.',
    'Tự khai nháp 1 lô xuất (EDA) + chuẩn bị chứng từ booking.',
    'Theo 1 lô từ lúc nhận A/N đến khi thông quan & trả rỗng container.',
    'Học xử lý luồng vàng/đỏ: chuẩn bị hồ sơ gốc, phối hợp OPS kiểm hoá.',
    'Học sửa tờ khai (IDD/IDA01/IDE) và các lỗi hay gặp dẫn đến phải sửa.',
    'Làm checklist cá nhân "trước khi bấm khai chính thức" (dựa trên lỗi đã gặp).',
    'Tổng kết tháng với mentor: điểm mạnh, điểm cần luyện tiếp.',
  ]},
];

// ---------- General workflow (roles: docs / ops / vận tải / kế toán) ----------
export const WORKFLOW = [
  ['1. Nhận & kiểm tra chứng từ', 'Docs', 'Hợp đồng, Invoice, P/L, Bill, A/N, D/N, C/O, booking. Đối chiếu khớp nhau; thiếu/sai báo khách đến khi đủ. Xác định: mở tờ khai tại hải quan nào, loại hình gì, hàng có cần giấy phép / kiểm tra chuyên ngành không.'],
  ['2. Khai nháp trên ECUS', 'Docs', 'Nhập dữ liệu, khai IDA (xuất: EDA). Tính đúng thuế theo tên hàng, HS; cộng phí, cước nếu có. Xuất bản nháp gửi khách kiểm tra.'],
  ['3. Khai chính thức', 'Docs', 'Khách duyệt xong → kiểm tra lại 1 lần → đăng ký IDC (xuất: EDC). Gửi tờ khai & danh sách hàng cho khách.'],
  ['4. Phân luồng', 'Docs + OPS', 'Xanh: nộp thuế xong là thông quan. Vàng: chuẩn bị bộ chứng từ gốc, đóng dấu khách để hải quan kiểm tra hồ sơ. Đỏ: chuẩn bị hồ sơ gốc + làm thủ tục kiểm hoá.'],
  ['5. Gửi vận tải lấy/giao hàng', 'Docs + Vận tải', 'Gửi tờ khai (excel, mã vạch), phí CSHT cho đội vận tải. Hàng đỏ: đưa hàng đến nơi kiểm hoá rồi mới giao khách. Hàng xuất luồng đỏ: niêm phong, kẹp chì trước khi đi cửa khẩu.'],
  ['6. Kết thúc', 'Kế toán', 'Chốt chi phí, tổng hợp bảng kê cho khách.'],
];

export const FLOWS_BY_TYPE = [
  ['SXXK — Sản xuất xuất khẩu', 'Nhập NPL E31 → sản xuất → xuất SP E62. Phải khai danh mục NPL, SP, định mức trên ECUS ở trạng thái "đã duyệt" trước khi khai. Nhập E31: miễn VAT, thuế NK nộp (có thể được ân hạn 275 ngày nếu đủ điều kiện), sau đó được hoàn/không thu khi xuất SP. Xuất E62: thuế XK miễn, VAT 0%.'],
  ['Gia công xuôi (nhận gia công cho nước ngoài)', 'Khai hợp đồng gia công + danh mục NPL, SP, MMTB, định mức. Nhập NPL E21 (DNCX: E11) → xuất SP E52. NPL nhập: miễn NK + VAT. Xử lý NPL dư, phế liệu trong thời hạn quy định sau khi kết thúc hợp đồng.'],
  ['Gia công ngược (thuê nước ngoài gia công)', 'Xuất NPL E82 → nhập lại SP E41. SP nhập về chịu thuế trên phần NPL bên ngoài cung ứng và phí gia công.'],
  ['DNCX nhập máy móc, CCDC', 'Mở tờ khai tại hải quan quản lý DNCX. Tạo tài sản cố định: E13. Hàng tiêu dùng trực tiếp: A12 (tài liệu nội bộ có ngưỡng giá trị để phân biệt — hỏi mentor quy định công ty).'],
  ['Hàng phi mậu dịch (mẫu, quà biếu…)', 'Nhập H11, xuất H21. Hàng không thanh toán nhưng vẫn phải xác định trị giá và tính thuế theo quy định.'],
  ['Kho ngoại quan (KNQ)', 'Nước ngoài → KNQ: chủ kho mở tờ khai vận chuyển (OLA) + danh mục hàng. KNQ → nội địa: DN nội địa mở tờ khai nhập. Kiểm tra số lượng, quy cách, niêm phong khi ra/vào kho.'],
  ['Chuyển đổi mục đích sử dụng', 'Hàng đã nhập miễn/không chịu thuế nay bán nội địa → mở tờ khai A42, tính thuế tại thời điểm chuyển đổi. Tái xuất trả ra nước ngoài → B13.'],
  ['Nợ C/O', 'Chưa có C/O lúc khai: xin nợ C/O, nộp thuế theo mức thường. Nộp C/O trong thời hạn (tài liệu ghi 30 ngày — kiểm tra quy định hiện hành) → điều chỉnh thuế (AMA) → làm hồ sơ hoàn thuế.'],
];

// ---------- VNACCS operations ----------
export const VNACCS_OPS = [
  { code: 'IDA', side: 'Nhập', name: 'Khai trước thông tin tờ khai nhập khẩu', note: 'Nhập dữ liệu tờ khai (khai "nháp"). Hệ thống tự điền một số chỉ tiêu, tính thuế và trả thông tin để kiểm tra. Chưa phải tờ khai chính thức.' },
  { code: 'IDB', side: 'Nhập', name: 'Gọi lại màn hình IDA', note: 'Sửa TRƯỚC khi đăng ký (chưa IDC): gọi lại IDA để sửa rồi khai lại.' },
  { code: 'IDC', side: 'Nhập', name: 'Đăng ký tờ khai nhập khẩu', note: 'Chính thức đăng ký tờ khai. Hệ thống cấp số và phân luồng.' },
  { code: 'IDD', side: 'Nhập', name: 'Gọi thông tin để khai sửa đổi, bổ sung', note: 'SAU khi đăng ký, trước thông quan. Lần sửa đầu hiển thị toàn bộ IDA; lần sau hiển thị bản IDA01 mới nhất.' },
  { code: 'IDA01', side: 'Nhập', name: 'Khai sửa đổi, bổ sung trong thông quan', note: 'Màn hình nhập nội dung sửa; hệ thống cấp số nhánh tạm, hiển thị tại IDE.' },
  { code: 'IDE', side: 'Nhập', name: 'Đăng ký tờ khai sửa đổi, bổ sung', note: 'Bấm gửi tại IDE để hoàn tất việc sửa.' },
  { code: 'EDA', side: 'Xuất', name: 'Khai trước thông tin tờ khai xuất khẩu', note: 'Tương tự IDA cho hàng xuất.' },
  { code: 'EDB', side: 'Xuất', name: 'Gọi lại màn hình EDA', note: 'Sửa trước khi đăng ký (chưa EDC).' },
  { code: 'EDC', side: 'Xuất', name: 'Đăng ký tờ khai xuất khẩu', note: 'Chính thức đăng ký, hệ thống cấp số và phân luồng.' },
  { code: 'EDD', side: 'Xuất', name: 'Gọi thông tin để khai sửa đổi, bổ sung', note: 'Sau khi đăng ký, trước thông quan.' },
  { code: 'EDA01', side: 'Xuất', name: 'Khai sửa đổi, bổ sung trong thông quan', note: 'Nhập nội dung sửa cho tờ khai xuất.' },
  { code: 'EDE', side: 'Xuất', name: 'Đăng ký tờ khai xuất khẩu sửa đổi', note: 'Gửi để hoàn tất việc sửa tờ khai xuất.' },
  { code: 'MIC', side: 'Nhập', name: 'Tờ khai nhập khẩu hàng trị giá thấp', note: 'Tờ khai rút gọn (thường gặp ở hàng chuyển phát nhanh).' },
  { code: 'MEC', side: 'Xuất', name: 'Tờ khai xuất khẩu hàng trị giá thấp', note: 'Tờ khai rút gọn cho hàng xuất trị giá thấp.' },
];

export const LANES = [
  { lane: 'Luồng xanh (1)', color: 'green', desc: 'Miễn kiểm tra hồ sơ và thực tế hàng. Nộp thuế xong là thông quan.' },
  { lane: 'Luồng vàng (2)', color: 'amber', desc: 'Kiểm tra hồ sơ (chứng từ gốc). Miễn kiểm tra thực tế hàng.' },
  { lane: 'Luồng đỏ (3)', color: 'red', desc: 'Kiểm tra hồ sơ và thực tế hàng hoá (kiểm hoá, có thể soi container).' },
];

export const OPS_TIPS = [
  'Sửa trước khi đăng ký → IDB/EDB. Sửa sau khi đăng ký → IDD → IDA01 → IDE (xuất: EDD → EDA01 → EDE).',
  'Số lần khai sửa trong thông quan tối đa là 9 (ký tự cuối số tờ khai; 0 = chưa sửa).',
  'Tờ khai đã sửa đổi, bổ sung không được phân luồng xanh.',
  'Khai SAI loại hình thì không sửa được: phải huỷ tờ khai hoặc chuyển đổi loại hình (phức tạp). Luôn chốt loại hình trước khi khai.',
];

// ---------- Mã loại hình (Quyết định 1357/QĐ-TCHQ) ----------
export const LOAI_HINH = [
  { code: 'A11', side: 'Nhập', name: 'Nhập kinh doanh tiêu dùng', use: 'Nhập hàng tiêu dùng để kinh doanh thương mại đơn thuần (không làm nguyên liệu sản xuất).' },
  { code: 'A12', side: 'Nhập', name: 'Nhập kinh doanh sản xuất', use: 'Nhập máy móc tạo TSCĐ (không miễn thuế dự án), nguyên liệu cho sản xuất, hàng DNCX tiêu dùng trực tiếp… (trừ trường hợp A41).' },
  { code: 'A21', side: 'Nhập', name: 'Chuyển tiêu thụ nội địa từ nguồn tạm nhập', use: 'Hàng đã tạm nhập nay bán / dùng tại Việt Nam.' },
  { code: 'A31', side: 'Nhập', name: 'Nhập hàng xuất khẩu bị trả lại', use: 'Hàng đã xuất bị trả về (sửa chữa, tái chế, tiêu thụ nội địa, tiêu huỷ, tái xuất nước thứ 3).' },
  { code: 'A41', side: 'Nhập', name: 'Nhập kinh doanh của DN đầu tư', use: 'DN có vốn FDI thực hiện quyền nhập khẩu để kinh doanh (kể cả DNCX có quyền kinh doanh).' },
  { code: 'A42', side: 'Nhập', name: 'Chuyển tiêu thụ nội địa khác', use: 'Hàng đã khai miễn/không chịu thuế, ân hạn (SXXK)… nay chuyển mục đích sang tiêu thụ nội địa (trừ A21).' },
  { code: 'E11', side: 'Nhập', name: 'Nhập nguyên liệu của DNCX', use: 'DNCX nhập nguyên liệu, vật tư từ nước ngoài để sản xuất, gia công hàng xuất.' },
  { code: 'E13', side: 'Nhập', name: 'Nhập tạo TSCĐ của DNCX', use: 'DNCX nhập máy móc tạo tài sản cố định (từ nước ngoài, nội địa, DNCX khác).' },
  { code: 'E15', side: 'Nhập', name: 'Nhập nguyên liệu của DNCX từ nội địa', use: 'DNCX mua nguyên liệu từ nội địa để sản xuất hàng xuất.' },
  { code: 'E21', side: 'Nhập', name: 'Nhập nguyên liệu để gia công cho TNNN', use: 'Nhận gia công cho thương nhân nước ngoài (kể cả DN nội địa gia công cho DNCX).' },
  { code: 'E23', side: 'Nhập', name: 'Nhập NL gia công từ hợp đồng khác chuyển sang', use: 'Chuyển nguyên liệu từ hợp đồng gia công khác sang.' },
  { code: 'E31', side: 'Nhập', name: 'Nhập nguyên liệu sản xuất xuất khẩu', use: 'Nhập nguyên liệu để sản xuất hàng xuất khẩu (SXXK).' },
  { code: 'E41', side: 'Nhập', name: 'Nhập sản phẩm thuê gia công ở nước ngoài', use: 'Nhập lại sản phẩm sau khi thuê nước ngoài (hoặc DNCX) gia công.' },
  { code: 'G11', side: 'Nhập', name: 'Tạm nhập hàng kinh doanh TNTX', use: 'Nhập để kinh doanh tạm nhập tái xuất.' },
  { code: 'G12', side: 'Nhập', name: 'Tạm nhập máy móc cho dự án có thời hạn', use: 'Thuê, mượn máy móc từ nước ngoài / khu phi thuế quan.' },
  { code: 'G13', side: 'Nhập', name: 'Tạm nhập miễn thuế', use: 'Máy móc bên thuê gia công cung cấp; hàng mẫu, triển lãm, quảng cáo…' },
  { code: 'G51', side: 'Nhập', name: 'Tái nhập hàng đã tạm xuất', use: 'Nhập lại hàng đã xuất theo chế độ tạm (đi cặp G61).' },
  { code: 'C11', side: 'Nhập', name: 'Hàng gửi kho ngoại quan', use: 'Đưa hàng vào kho ngoại quan.' },
  { code: 'C21', side: 'Nhập', name: 'Hàng đưa vào khu phi thuế quan', use: 'Đưa hàng vào khu phi thuế quan.' },
  { code: 'H11', side: 'Nhập', name: 'Hàng nhập khẩu khác', use: 'Hàng phi mậu dịch (mẫu, quà biếu…) và các trường hợp chưa có mã riêng.' },
  { code: 'B11', side: 'Xuất', name: 'Xuất kinh doanh; xuất của DN đầu tư', use: 'Xuất hàng thương mại thông thường (trừ SP gia công, SXXK, DNCX).' },
  { code: 'B12', side: 'Xuất', name: 'Xuất sau khi đã tạm xuất', use: 'Hàng đã tạm xuất nay quyết định bán hẳn.' },
  { code: 'B13', side: 'Xuất', name: 'Xuất trả hàng đã nhập khẩu', use: 'Trả lại hàng đã nhập (nguyên trạng); tái xuất TSCĐ, NPL chuyển đổi.' },
  { code: 'E42', side: 'Xuất', name: 'Xuất sản phẩm của DNCX', use: 'DNCX xuất sản phẩm (ra nước ngoài hoặc vào nội địa).' },
  { code: 'E52', side: 'Xuất', name: 'Xuất sản phẩm gia công cho TNNN', use: 'Xuất trả sản phẩm gia công (kể cả giao theo chỉ định của bên thuê).' },
  { code: 'E54', side: 'Xuất', name: 'Xuất NL gia công sang hợp đồng khác', use: 'Chuyển nguyên liệu sang hợp đồng gia công khác (máy móc dùng G23).' },
  { code: 'E62', side: 'Xuất', name: 'Xuất sản phẩm sản xuất xuất khẩu', use: 'Xuất SP làm từ nguyên liệu nhập E31.' },
  { code: 'E82', side: 'Xuất', name: 'Xuất NL thuê gia công ở nước ngoài', use: 'Gia công ngược: xuất nguyên liệu đi (máy móc dùng G61).' },
  { code: 'G21', side: 'Xuất', name: 'Tái xuất hàng kinh doanh TNTX', use: 'Xuất đi hàng đã tạm nhập G11.' },
  { code: 'G22', side: 'Xuất', name: 'Tái xuất máy móc thuê cho dự án', use: 'Đi cặp G12.' },
  { code: 'G23', side: 'Xuất', name: 'Tái xuất hàng miễn thuế tạm nhập', use: 'Đi cặp G13.' },
  { code: 'G24', side: 'Xuất', name: 'Tái xuất khác', use: 'Các trường hợp tái xuất chưa có mã riêng.' },
  { code: 'G61', side: 'Xuất', name: 'Tạm xuất hàng hoá', use: 'Mang hàng ra nước ngoài/khu phi thuế quan theo chế độ tạm (đi cặp G51).' },
  { code: 'C12', side: 'Xuất', name: 'Hàng xuất kho ngoại quan', use: 'Đưa hàng ra khỏi kho ngoại quan (đi cặp C11).' },
  { code: 'C22', side: 'Xuất', name: 'Hàng đưa ra khỏi khu phi thuế quan', use: 'Đi cặp C21.' },
  { code: 'H21', side: 'Xuất', name: 'Xuất khẩu hàng khác', use: 'Hàng phi mậu dịch xuất và trường hợp chưa có mã riêng.' },
];

export const PAIRS = [
  ['E31', 'E62', 'Sản xuất xuất khẩu'], ['E21', 'E52', 'Gia công xuôi'], ['E82', 'E41', 'Gia công ngược (xuất trước, nhập sau)'],
  ['E11', 'E42', 'DNCX'], ['G11', 'G21', 'Tạm nhập tái xuất'], ['G12', 'G22', 'Máy móc dự án'], ['G13', 'G23', 'Tạm nhập miễn thuế'],
  ['G61', 'G51', 'Tạm xuất tái nhập (xuất trước)'], ['C11', 'C12', 'Kho ngoại quan'], ['C21', 'C22', 'Khu phi thuế quan'], ['A31', 'B13', 'Hàng trả về / trả lại'],
];

// ---------- Incoterms 2020 ----------
export const INCOTERMS = [
  { term: 'EXW', name: 'Ex Works — Giao tại xưởng', mode: 'Mọi phương thức', risk: 'Tại xưởng người bán', main: 'Người mua', ins: 'Không bắt buộc', note: 'Người mua lo cả thông quan xuất khẩu. Nghĩa vụ người bán ít nhất.' },
  { term: 'FCA', name: 'Free Carrier — Giao cho người chuyên chở', mode: 'Mọi phương thức', risk: 'Khi giao cho người chuyên chở do người mua chỉ định', main: 'Người mua', ins: 'Không bắt buộc', note: 'Người bán làm thông quan xuất khẩu. Hợp với container, air.' },
  { term: 'FAS', name: 'Free Alongside Ship — Giao dọc mạn tàu', mode: 'Đường biển', risk: 'Hàng đặt dọc mạn tàu tại cảng xếp', main: 'Người mua', ins: 'Không bắt buộc', note: 'Hay dùng cho hàng rời.' },
  { term: 'FOB', name: 'Free On Board — Giao lên tàu', mode: 'Đường biển', risk: 'Hàng đã xếp lên tàu tại cảng xếp', main: 'Người mua', ins: 'Không bắt buộc', note: 'Phổ biến ở VN. Tính thuế NK phải cộng cước + bảo hiểm.' },
  { term: 'CFR', name: 'Cost and Freight — Tiền hàng và cước', mode: 'Đường biển', risk: 'Hàng đã xếp lên tàu tại cảng xếp', main: 'Người bán', ins: 'Không bắt buộc', note: 'Người bán trả cước nhưng rủi ro đã chuyển từ cảng đi.' },
  { term: 'CIF', name: 'Cost, Insurance and Freight', mode: 'Đường biển', risk: 'Hàng đã xếp lên tàu tại cảng xếp', main: 'Người bán', ins: 'Người bán (tối thiểu, ICC C)', note: 'Giá CIF thường chính là trị giá tính thuế NK.' },
  { term: 'CPT', name: 'Carriage Paid To — Cước trả tới', mode: 'Mọi phương thức', risk: 'Khi giao cho người chuyên chở đầu tiên', main: 'Người bán', ins: 'Không bắt buộc', note: 'Bản "mọi phương thức" của CFR.' },
  { term: 'CIP', name: 'Carriage and Insurance Paid To', mode: 'Mọi phương thức', risk: 'Khi giao cho người chuyên chở đầu tiên', main: 'Người bán', ins: 'Người bán (mức cao, ICC A)', note: 'Incoterms 2020 nâng bảo hiểm CIP lên ICC A (tài liệu cũ ghi "tối thiểu").' },
  { term: 'DAP', name: 'Delivered At Place — Giao tại nơi đến', mode: 'Mọi phương thức', risk: 'Tại nơi đến, trên phương tiện, sẵn sàng dỡ', main: 'Người bán', ins: 'Không bắt buộc', note: 'Người mua lo thông quan nhập khẩu và thuế.' },
  { term: 'DPU', name: 'Delivered at Place Unloaded — Giao đã dỡ', mode: 'Mọi phương thức', risk: 'Tại nơi đến, sau khi đã dỡ hàng', main: 'Người bán', ins: 'Không bắt buộc', note: 'Thay cho DAT của Incoterms 2010.' },
  { term: 'DDP', name: 'Delivered Duty Paid — Giao đã nộp thuế', mode: 'Mọi phương thức', risk: 'Tại nơi đến, đã thông quan nhập khẩu', main: 'Người bán', ins: 'Không bắt buộc', note: 'Người bán lo cả thuế nhập khẩu. Nghĩa vụ người bán nhiều nhất.' },
];

// ---------- Chứng từ, C/O, thanh toán, phí ----------
export const DOC_SETS = [
  ['Hàng nhập', 'Hợp đồng/PO, Invoice, Packing list, Bill (B/L, AWB), Debit Note, Arrival Notice, C/O (nếu có), giấy phép / kiểm tra chuyên ngành (nếu có), công văn (nếu có).'],
  ['Hàng xuất', 'Hợp đồng/PO, Invoice, Packing list, Booking, giấy phép xuất khẩu (nếu có).'],
  ['Lần đầu làm thủ tục', 'Bổ sung: giấy chứng nhận đăng ký doanh nghiệp / đầu tư, mã số thuế, giấy giới thiệu / uỷ quyền.'],
];

export const CO_FORMS = [
  ['Form D', 'ASEAN (ATIGA)', 'Ưu đãi'], ['Form E', 'ASEAN – Trung Quốc (ACFTA)', 'Ưu đãi'], ['Form AK', 'ASEAN – Hàn Quốc', 'Ưu đãi'],
  ['Form VK', 'Việt Nam – Hàn Quốc (VKFTA)', 'Ưu đãi'], ['Form AJ / VJ', 'ASEAN – Nhật / Việt Nam – Nhật', 'Ưu đãi'],
  ['EUR.1 / tự chứng nhận', 'Việt Nam – EU (EVFTA)', 'Ưu đãi'], ['Form CPTPP', 'Hiệp định CPTPP', 'Ưu đãi'],
  ['Form S', 'Việt Nam – Lào', 'Ưu đãi'], ['Form B', 'Xuất xứ không ưu đãi (mọi nước)', 'Không ưu đãi'],
];

export const PAYMENTS = [
  ['T/T trả trước', 'Người mua trả tiền trước khi giao hàng.', 'Người bán an toàn nhất; người mua rủi ro cao.'],
  ['L/C — Thư tín dụng', 'Ngân hàng cam kết trả khi bộ chứng từ phù hợp L/C.', 'Cân bằng cho cả hai; phí cao, chứng từ phải khớp tuyệt đối.'],
  ['D/P — Nhờ thu trả ngay', 'Người mua trả tiền tại ngân hàng mới nhận được chứng từ.', 'Người bán rủi ro nếu người mua không nhận chứng từ.'],
  ['D/A — Nhờ thu chấp nhận', 'Người mua ký chấp nhận hối phiếu là nhận chứng từ, trả tiền khi đến hạn.', 'Người bán rủi ro cao hơn D/P.'],
  ['Ghi sổ (Open account)', 'Giao hàng trước, thanh toán sau theo kỳ.', 'Người bán rủi ro cao nhất.'],
];

export const FEES = [
  ['THC', 'Terminal Handling Charge — phí xếp dỡ tại cảng, thu theo container.'],
  ['CIC', 'Container Imbalance Charge — phí mất cân bằng vỏ container (điều chuyển vỏ rỗng).'],
  ['D/O fee', 'Phí lệnh giao hàng (hàng nhập).'],
  ['B/L fee, AWB fee', 'Phí phát hành vận đơn (hàng xuất).'],
  ['Handling fee', 'Phí forwarder thu khi làm việc với đại lý nước ngoài (manifest, B/L, D/O…).'],
  ['CFS fee', 'Phí đóng/rút hàng lẻ (LCL) tại kho CFS.'],
  ['BAF / FAF / EBS', 'Phụ phí biến động giá nhiên liệu.'],
  ['CAF', 'Phụ phí biến động tỷ giá.'],
  ['PSS', 'Peak Season Surcharge — phụ phí mùa cao điểm.'],
  ['GRI', 'General Rate Increase — tăng giá cước chung.'],
  ['AMS / ISF', 'Khai báo hàng hoá trước cho hải quan Mỹ (AMS; ISF do nhà nhập khẩu Mỹ).'],
  ['ENS / AFR', 'Khai báo trước tương tự cho EU (ENS) / Nhật (AFR).'],
  ['PCS', 'Port Congestion Surcharge — phụ phí tắc nghẽn cảng.'],
  ['COD', 'Change of Destination — phí thay đổi cảng đích.'],
  ['Amendment fee', 'Phí sửa vận đơn.'],
  ['DEM', 'Demurrage — lưu container trong cảng quá hạn miễn phí.'],
  ['DET', 'Detention — giữ container ngoài cảng quá hạn miễn phí.'],
  ['Storage', 'Phí lưu bãi do cảng thu.'],
  ['Phí cắm điện', 'Container lạnh (reefer) cắm điện tại cảng.'],
  ['Phí CSHT', 'Phí sử dụng hạ tầng cảng biển (do địa phương thu).'],
];

export const GLOSSARY = [
  ['VNACCS/VCIS', 'Hệ thống thông quan tự động của Hải quan Việt Nam. VNACCS xử lý khai báo; VCIS quản lý rủi ro, phân luồng.'],
  ['ECUS', 'Phần mềm khai báo hải quan (Thái Sơn) mà doanh nghiệp dùng để gửi dữ liệu lên VNACCS.'],
  ['HS code', 'Mã phân loại hàng hoá (8 số ở VN). Quyết định thuế suất, chính sách quản lý, giấy phép.'],
  ['Commercial Invoice', 'Hoá đơn thương mại: trị giá hàng, Incoterms, người mua/bán.'],
  ['Packing List (P/L)', 'Phiếu đóng gói: số kiện, kg, CBM.'],
  ['Bill of Lading (B/L)', 'Vận đơn đường biển: biên lai nhận hàng, bằng chứng hợp đồng vận chuyển, chứng từ sở hữu hàng.'],
  ['MBL / HBL', 'Master Bill do hãng tàu/hãng bay cấp; House Bill do forwarder cấp. DN mở tờ khai & lấy hàng theo HBL; MBL để tham chiếu.'],
  ['AWB', 'Air Waybill — vận đơn hàng không (MAWB / HAWB).'],
  ['Arrival Notice (A/N)', 'Thông báo hàng đến: hàng về cảng/kho nào, khi nào — thông tin để mở tờ khai.'],
  ['Debit Note (D/N)', 'Bảng kê các phí forwarder/hãng tàu thu.'],
  ['Booking', 'Xác nhận đặt chỗ trên tàu/chuyến bay cho hàng xuất.'],
  ['D/O', 'Delivery Order — lệnh giao hàng, cần để lấy hàng tại cảng/kho.'],
  ['C/O', 'Giấy chứng nhận xuất xứ. C/O ưu đãi hợp lệ → được hưởng thuế suất ưu đãi đặc biệt (FTA).'],
  ['NPL', 'Nguyên phụ liệu.'],
  ['Định mức', 'Lượng NPL dùng để làm ra 1 đơn vị sản phẩm. Bắt buộc với SXXK, gia công.'],
  ['FCL / LCL', 'Nguyên container / hàng lẻ ghép container.'],
  ['CY / CFS', 'Bãi container / kho khai thác hàng lẻ.'],
  ['ICD', 'Cảng cạn nội địa.'],
  ['GW / VW / CW', 'Trọng lượng thực / trọng lượng thể tích / trọng lượng tính cước.'],
  ['CBM', 'Mét khối — đơn vị thể tích tính cước đường biển.'],
  ['Container', "Phổ biến: 20', 40', 40'HC, 45'HC; đặc biệt: reefer (lạnh), open top, flat rack."],
  ['Kiểm tra chuyên ngành', 'Kiểm tra chất lượng, ATTP, kiểm dịch… do bộ ngành thực hiện trước thông quan.'],
  ['Giải phóng hàng / Mang hàng về bảo quản', 'Đưa hàng về khi chưa hoàn tất nghĩa vụ thuế / đang chờ kết quả kiểm tra chuyên ngành.'],
  ['Kho ngoại quan (KNQ)', 'Kho lưu hàng chưa làm thủ tục nhập khẩu vào VN hoặc chờ xuất đi.'],
  ['OLA', 'Nghiệp vụ khai báo vận chuyển độc lập (hàng chịu sự giám sát hải quan, ví dụ ra/vào KNQ).'],
  ['DNCX', 'Doanh nghiệp chế xuất — được coi như khu phi thuế quan.'],
  ['SXXK', 'Sản xuất xuất khẩu: nhập NPL (E31) sản xuất hàng xuất (E62).'],
  ['Gia công', 'Nhận NPL của đối tác nước ngoài (E21), gia công, xuất trả SP (E52).'],
  ['TNTX', 'Tạm nhập tái xuất.'],
  ['Ân hạn thuế', 'Được nộp thuế NK muộn (SXXK tối đa 275 ngày nếu đủ điều kiện).'],
  ['Trị giá tính thuế', 'Giá thực tế phải trả đến cửa khẩu nhập đầu tiên (≈ CIF), quy đổi VND theo tỷ giá tính thuế.'],
  ['AMA', 'Nghiệp vụ khai bổ sung thay đổi số thuế sau thông quan.'],
  ['Thuế tự vệ / chống bán phá giá', 'Thuế bổ sung để bảo vệ sản xuất trong nước, áp cho một số mặt hàng / nguồn gốc cụ thể.'],
];

// ---------- Outdated points in older (2021) training materials ----------
export const ERRATA = [
  ['Incoterms 2010', 'Hiện hành là Incoterms 2020: DAT đổi thành DPU; CIP bắt buộc bảo hiểm mức cao (ICC A); FCA cho phép vận đơn "đã xếp hàng".'],
  ['Tổng cục Hải quan, Chi cục', 'Từ 2025 bộ máy hải quan được tổ chức lại (Cục Hải quan thuộc Bộ Tài chính, các chi cục khu vực). Văn bản mới ký hiệu "CHQ" thay cho "TCHQ".'],
  ['Mã E56', 'Đã bị bãi bỏ theo Quyết định 1357/QĐ-TCHQ (2021).'],
  ['A11 vs A12 theo nơi mở tờ khai', 'Cách phân biệt "khai tại cửa khẩu → A11, ngoài cửa khẩu → A12" lấy từ Công văn 2765/2015 — văn bản này đã bị thay thế bởi QĐ 1357. Hỏi mentor cách công ty đang áp dụng.'],
  ['Mô tả G21 trong tài liệu', 'Tài liệu ghi nhầm mô tả của E62. Đúng: G21 = tái xuất hàng kinh doanh tạm nhập tái xuất.'],
  ['Xuất phi mậu dịch "mở TK E21"', 'Nhầm lẫn trong tài liệu: xuất phi mậu dịch dùng H21; E21 là nhập NL gia công.'],
  ['Thuế GTGT 10%', 'Nhiều mặt hàng đang được giảm còn 8% đến hết 31/12/2026 (NĐ 174/2025). Kiểm tra danh mục loại trừ.'],
  ['Form D theo CEPT', 'CEPT đã được thay bằng hiệp định ATIGA.'],
  ['Thông tư 38/2015, Nghị định 08/2015', 'Đã được sửa đổi nhiều lần (TT 39/2018, NĐ 59/2018 …). Khi trích dẫn, luôn kiểm tra văn bản hợp nhất mới nhất.'],
];

// ---------- Situational quiz: choose the right declaration type ----------
export const SCENARIOS = [
  ['Công ty thương mại Việt Nam nhập máy sấy tóc về bán lẻ.', 'A11'],
  ['Công ty 100% vốn Nhật (không phải DNCX) nhập mỹ phẩm về phân phối tại VN.', 'A41'],
  ['Xưởng may nội địa nhập vải từ Trung Quốc để may áo xuất sang Mỹ.', 'E31'],
  ['Xưởng may ở trên xuất lô áo sản xuất từ vải nhập E31.', 'E62'],
  ['Công ty nhận vải của khách Hàn Quốc để may gia công rồi trả hàng.', 'E21'],
  ['Xuất trả lô áo gia công cho khách Hàn Quốc.', 'E52'],
  ['Doanh nghiệp chế xuất nhập máy ép nhựa làm tài sản cố định.', 'E13'],
  ['Hàng đã xuất sang Úc bị khách trả lại do lỗi.', 'A31'],
  ['Tạm nhập máy móc trưng bày hội chợ, xong sẽ tái xuất.', 'G13'],
  ['Nhập hàng mẫu miễn phí khách gửi để chào hàng.', 'H11'],
  ['Đưa hàng từ nước ngoài vào kho ngoại quan chờ bán.', 'C11'],
  ['Nguyên liệu SXXK không dùng hết, nay bán cho công ty khác trong nước.', 'A42'],
];

export const SOURCES = [
  ['Quyết định 1357/QĐ-TCHQ (2021) — Bảng mã loại hình XNK', 'https://caselaw.vn/van-ban-phap-luat/363046-quyet-dinh-so-1357-qd-tchq-ngay-18-05-2021-ve-bang-ma-loai-hinh-xuat-khau-nhap-khau-va-huong-dan-su-dung-ban-hanh-boi-tong-cuc-hai-quan'],
  ['Hải quan Việt Nam — Sửa đổi thông tin khai báo nhập khẩu (IDA01)', 'https://www.customs.gov.vn/Lists/HaiQuanVietNam/Details.aspx?List=74c6bc80-f976-4544-a90e-a90f0cbefddc&ID=401&Web=c00daeed-988b-468d-b27c-717ca31ae3ff'],
  ['Cổng thông tin Hải quan Việt Nam (biểu thuế, văn bản)', 'https://www.customs.gov.vn'],
  ['Giảm thuế GTGT 10% → 8% đến hết 31/12/2026 (NĐ 174/2025/NĐ-CP)', 'https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/chi-tiet-mat-hang-giam-thue-gtgt-tu-10-xuong-8-den-het-nam-2026-892633-222484.html'],
];
