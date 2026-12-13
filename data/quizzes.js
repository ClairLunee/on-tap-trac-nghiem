// Danh sách bộ đề. Thêm bộ đề mới: chép hai file .md (đề + đáp án) vào data/<môn>/
// rồi thêm một mục vào mảng dưới đây.
// Bài điền đáp số (type: 'num'): de = file .tex đề bài, dapso = file đáp số (xem chú thích
// đầu file *_DapSo.md), loigiai = file lời giải .md.
//   course: 'vldc1' = Vật lý đại cương 1, 'vldc2' = Vật lý đại cương 2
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
];
