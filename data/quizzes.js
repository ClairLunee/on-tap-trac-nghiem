// Danh sách bộ đề. Thêm bộ đề mới: chép hai file .md (đề + đáp án) vào data/<môn>/
// rồi thêm một mục vào mảng dưới đây.
// Bài điền đáp số (type: 'num'): de = file .tex đề bài, dapso = file đáp số (xem chú thích
// đầu file *_DapSo.md), loigiai = file lời giải .md.
// Trắc nghiệm soạn bằng LaTeX (type: 'tex'): de, da = file .tex; hinh = thư mục chứa hình h<số>.svg
// biên dịch từ mã TikZ trong đề, tên theo \label{h:<số>}. Xem đầu file assets/textn.js.
// Điền khuyết (type: 'gap') và tìm lỗi sai (type: 'fix'): đoạn văn trong file .md, xem đầu file assets/para.js.
// them = file liệt kê thêm các cách viết được chấp nhận.
//   course: 'vldc1' = Vật lý đại cương 1, 'vldc2' = Vật lý đại cương 2, 'hdc1' = Hóa Đại Cương 1
//   da:     có thể là một mảng, khi file đáp án được chia thành nhiều phần (ghép lại theo thứ tự)
//   id:     tên ngắn, chỉ dùng chữ thường, số và dấu gạch ngang
window.TN_SOURCES = [
  {
    id: 'vldc1-ch9-10',
    course: 'vldc1',
    de: 'data/vldc1/TracNghiem_Ch9-10_DeBai.md',
    da: 'data/vldc1/TracNghiem_Ch9-10_DapAn.md',
    meta: 'Chương 9 và 10 · 60 câu bốn lựa chọn, 40 mệnh đề Đúng/Sai',
  },
  {
    id: 'vldc1-ch19-20',
    course: 'vldc1',
    de: 'data/vldc1/TracNghiem_Ch19-20_De.md',
    da: 'data/vldc1/TracNghiem_Ch19-20_DapAn.md',
    meta: 'Chương 19 và 20 · 60 câu bốn lựa chọn, 40 mệnh đề Đúng/Sai/Không xác định',
  },
  {
    id: 'vldc1-xacminh-ch9-20',
    course: 'vldc1',
    de: 'data/vldc1/TracNghiem_XacMinh_Ch9-10-11-19-20_De.md',
    da: 'data/vldc1/TracNghiem_XacMinh_Ch9-10-11-19-20_DapAn.md',
    meta: 'Chương 9, 10, 11, 19 và 20 · 100 mệnh đề Đúng/Sai/Không xác định',
  },
  {
    id: 'vldc1-nhiet-ch5-7',
    course: 'vldc1',
    type: 'num',
    de: 'data/vldc1/Chuong_5_6_7.tex',
    dapso: 'data/vldc1/Chuong_5_6_7_DapSo.md',
    loigiai: 'data/vldc1/Loi_giai_Chuong_5_6_7.md',
    meta: 'Trắc nghiệm 1 đáp án · Chương 5, 6, 7 · điền đáp số',
  },
  {
    id: 'vldc2-ch21-22',
    course: 'vldc2',
    type: 'tex',
    de: 'data/vldc2/de-trac-nghiem-ch21-22.tex',
    da: 'data/vldc2/dap-an-trac-nghiem-ch21-22.tex',
    hinh: 'data/vldc2/hinh-ch21-22/',
    meta: 'Chương 21 và 22 · 60 câu bốn lựa chọn, 40 mệnh đề Đúng/Sai/Không xác định',
  },
  {
    id: 'vldc2-ch23-24',
    course: 'vldc2',
    type: 'tex',
    de: 'data/vldc2/de-trac-nghiem-ch23-24.tex',
    da: 'data/vldc2/dap-an-trac-nghiem-ch23-24.tex',
    hinh: 'data/vldc2/hinh-ch23-24/',
    meta: 'Chương 23 và 24 · 60 câu bốn lựa chọn, 40 mệnh đề Đúng/Sai/Không xác định',
  },
  {
    id: 'hdc1-ch8',
    course: 'hdc1',
    type: 'tex',
    de: 'data/hdc1/Chuong8_Trac_nghiem_De.tex',
    da: ['data/hdc1/Chuong8_Trac_nghiem_Dap_an_phan1.tex', 'data/hdc1/Chuong8_Trac_nghiem_Dap_an_phan2.tex'],
    hinh: 'data/hdc1/hinh-ch8/',
    meta: 'Chương 8 · 60 câu bốn lựa chọn, 40 mệnh đề Đúng/Sai/Không xác định',
  },
  {
    id: 'hdc1-ch8-dien-khuyet',
    course: 'hdc1',
    type: 'gap',
    title: 'Chuong8_Dien_khuyet',
    de: 'data/hdc1/Chuong8_Dien_khuyet_Tim_loi_De.md',
    da: 'data/hdc1/Chuong8_Dien_khuyet_Tim_loi_Dap_an_phanA.md',
    them: 'data/hdc1/Chuong8_Dien_khuyet_Tim_loi_Them_dap_an.md',
    meta: 'Chương 8 · Điền khuyết đoạn văn, mỗi bài 10 ô',
  },
  {
    id: 'hdc1-ch8-tim-loi',
    course: 'hdc1',
    type: 'fix',
    title: 'Chuong8_Tim_loi',
    de: 'data/hdc1/Chuong8_Dien_khuyet_Tim_loi_De.md',
    da: 'data/hdc1/Chuong8_Dien_khuyet_Tim_loi_Dap_an_phanB.md',
    them: 'data/hdc1/Chuong8_Dien_khuyet_Tim_loi_Them_dap_an.md',
    meta: 'Chương 8 · Tìm và sửa lỗi sai trong đoạn văn, mỗi bài 10 từ',
  },
];
