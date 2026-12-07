# BỘ TRẮC NGHIỆM CHƯƠNG 19–20: THUYẾT ĐỘNG HỌC CHẤT KHÍ, ENTROPY VÀ ĐỊNH LUẬT II

> **Căn cứ:** Halliday, Resnick & Walker, *Fundamentals of Physics* (11th ed.), Chương 19 (*The Kinetic Theory of Gases*) và Chương 20 (*Entropy and the Second Law of Thermodynamics*), cùng hai tài liệu tổng hợp LaTeX của hai chương này. Phần mở rộng tham chiếu Schroeder, *An Introduction to Thermal Physics*; Stewart, *Calculus*; Zorich, *Mathematical Analysis*.
>
> **Cấu trúc:** 100 câu.
> - **Phần I (Câu 1–60):** Trắc nghiệm bốn lựa chọn A, B, C, D. Mỗi câu có **một** đáp án đúng duy nhất.
> - **Phần II (Câu 61–100):** Trắc nghiệm xác minh mệnh đề. Mỗi câu là **một** mệnh đề; chọn **một** trong ba phương án:
>   - **Đ (Đúng):** dữ kiện trong câu, cùng lý thuyết của Chương 19–20, **đủ** để kết luận mệnh đề đúng.
>   - **S (Sai):** dữ kiện **đủ** để kết luận mệnh đề sai. Một mệnh đề phổ quát ("mọi…", "luôn…") là Sai khi tồn tại phản ví dụ.
>   - **KXĐ (Không xác định):** dữ kiện **chưa đủ** để kết luận; tùy thông tin còn thiếu, mệnh đề có thể đúng hoặc sai.
>
> **Quy ước ký hiệu:** $W$ là công **do khí thực hiện**, nên $\Delta E_\text{int} = Q - W$ (như Halliday). $|Q_H|$, $|Q_L|$, $|W|$ là độ lớn. $T$ là nhiệt độ tuyệt đối. "Hệ kín" trong Chương 20 hiểu **theo nghĩa của Halliday**, tức hệ không trao đổi năng lượng với bên ngoài, trừ khi câu hỏi nói khác. Các câu không yêu cầu tính ra số.
>
> **Đáp án và diễn giải:** xem file `TracNghiem_Ch19-20_DapAn.md`.

---

# PHẦN I — TRẮC NGHIỆM BỐN LỰA CHỌN (Câu 1–60)

## I.1. Định nghĩa trong tài liệu (Câu 1–12)

**Câu 1.** Theo Halliday, **một mol** là:

- A. Khối lượng của $6.02\times10^{23}$ phân tử bất kỳ, tính bằng gam và như nhau cho mọi chất.
- B. Số phân tử chứa trong 22.4 lít khí ở mọi điều kiện nhiệt độ và áp suất bất kỳ.
- C. Lượng chất chứa $N_A$ thực thể cơ bản, với $N_A \approx 6.02\times10^{23}\ \text{mol}^{-1}$.
- D. Lượng khí có thể tích $1\ \text{m}^3$ ở áp suất 1 atm và nhiệt độ $0\,^\circ\text{C}$.

**Câu 2.** Theo Halliday, **khí lý tưởng** (ideal gas) là:

- A. Mô hình khí tuân theo đúng $pV = nRT$; khí thực tiến gần mô hình này khi mật độ đủ thấp.
- B. Khí có các phân tử đứng yên, chỉ tác dụng lên thành bình bằng trọng lượng của chúng.
- C. Khí có lực hút giữa các phân tử đủ mạnh để giữ chúng ở những khoảng cách cố định.
- D. Khí chỉ gồm nguyên tử đơn, vì phân tử nhiều nguyên tử luôn lệch khỏi $pV = nRT$.

**Câu 3.** **Tốc độ căn quân phương** (root-mean-square speed) $v_\text{rms}$ được định nghĩa là:

- A. Tốc độ mà số phân tử có tốc độ đó là lớn nhất trong toàn bộ mẫu khí.
- B. Trung bình cộng các tốc độ của mọi phân tử trong mẫu khí đang xét.
- C. Độ lớn của vectơ vận tốc trung bình của mọi phân tử trong mẫu khí.
- D. Căn bậc hai của trung bình bình phương tốc độ các phân tử trong mẫu khí.

**Câu 4.** **Quãng đường tự do trung bình** (mean free path) $\lambda$ là:

- A. Khoảng cách trung bình giữa hai phân tử gần nhau nhất tại một thời điểm bất kỳ.
- B. Quãng đường trung bình mà một phân tử đi được giữa hai va chạm liên tiếp.
- C. Quãng đường phân tử đi từ thành bình này sang thành bình đối diện.
- D. Đường kính hiệu dụng của phân tử khi tính tiết diện va chạm với nhau.

**Câu 5.** Theo **định lý phân đều năng lượng** (equipartition theorem), mỗi bậc tự do của phân tử có năng lượng trung bình bằng:

- A. $\tfrac12kT$ cho mỗi phân tử, tức $\tfrac12RT$ cho mỗi mol khí.
- B. $\tfrac32kT$ cho mỗi phân tử, bất kể đó là bậc tự do loại nào.
- C. $kT$ cho mỗi phân tử, vì luôn có cả động năng lẫn thế năng đi kèm.
- D. $\tfrac12mv^2$ cho mỗi phân tử, phụ thuộc khối lượng của phân tử đó.

**Câu 6.** Quá trình **đoạn nhiệt** (adiabatic process) là quá trình:

- A. Có nhiệt độ giữ không đổi nhờ tiếp xúc với một nguồn nhiệt rất lớn.
- B. Có thể tích không đổi nên khí không thực hiện bất kỳ công nào.
- C. Xảy ra mà không có nhiệt trao đổi giữa hệ và môi trường ($Q = 0$).
- D. Có nội năng của khí giữ không đổi trong suốt diễn biến của nó.

**Câu 7.** Theo Halliday, **giãn nở tự do** (free expansion) của khí lý tưởng là:

- A. Giãn nở đẳng nhiệt chậm, khí luôn cân bằng với một nguồn nhiệt bên ngoài.
- B. Giãn nở đoạn nhiệt vào chân không: $Q = W = 0$ nên nội năng giữ nguyên.
- C. Giãn nở đoạn nhiệt chuẩn tĩnh: khí đẩy pít-tông và lạnh đi theo $pV^\gamma$.
- D. Giãn nở đẳng áp: khí nhận nhiệt để giữ áp suất bằng áp suất khí quyển.

**Câu 8.** Theo Halliday, biến thiên entropy $\Delta S = \int_i^f dQ/T$ phải được tính:

- A. Trên chính quá trình thực đã xảy ra, kể cả khi quá trình đó không thuận nghịch.
- B. Trên quá trình đẳng tích nối hai trạng thái, vì khi đó công bằng 0.
- C. Chỉ khi nhiệt độ giữ không đổi, để có thể đưa $T$ ra ngoài tích phân.
- D. Trên một quá trình thuận nghịch bất kỳ nối cùng trạng thái đầu và cuối.

**Câu 9.** **Quá trình không thuận nghịch** (irreversible process) là quá trình:

- A. Vi phạm định luật I, vì năng lượng của hệ không được bảo toàn.
- B. Có nhiệt độ thay đổi, nên không thể biểu diễn trên giản đồ $p$–$V$.
- C. Không thể đảo ngược bằng những thay đổi nhỏ của môi trường.
- D. Mà hệ không thể quay về trạng thái đầu bằng bất kỳ cách nào.

**Câu 10.** **Hiệu suất** (efficiency) của một động cơ nhiệt được định nghĩa là:

- A. Tỉ số giữa công thu được và nhiệt lấy từ nguồn nóng, $|W|/|Q_H|$.
- B. Tỉ số giữa nhiệt nhả cho nguồn lạnh và nhiệt lấy từ nguồn nóng.
- C. Tỉ số giữa công thu được và nhiệt nhả cho nguồn lạnh, $|W|/|Q_L|$.
- D. Tỉ số giữa nhiệt độ nguồn lạnh và nhiệt độ nguồn nóng, $T_L/T_H$.

**Câu 11.** Trong cách nhìn thống kê của Halliday, một **vi trạng thái** (microstate) của $N$ phân tử trong hộp chia đôi là:

- A. Số phân tử ở mỗi nửa hộp, không quan tâm đó là những phân tử nào.
- B. Tập hợp mọi cấu hình có cùng số phân tử ở nửa trái của hộp.
- C. Trạng thái của một phân tử đơn lẻ, với vị trí và vận tốc hoàn toàn xác định.
- D. Một cách sắp xếp cụ thể, chỉ rõ từng phân tử nằm ở nửa nào của hộp.

**Câu 12.** **Giả thiết cơ bản của cơ học thống kê** (basic assumption of statistical mechanics) theo Halliday là:

- A. Mọi cấu hình có xác suất xảy ra như nhau, bất kể số vi trạng thái mà nó chứa.
- B. Mọi vi trạng thái có xác suất như nhau, nên cấu hình nhiều vi trạng thái hay gặp hơn.
- C. Hệ luôn nằm ở cấu hình có số vi trạng thái lớn nhất tại mọi thời điểm quan sát.
- D. Xác suất của một vi trạng thái tỉ lệ thuận với năng lượng mà vi trạng thái đó mang.

## I.2. Công thức và ý nghĩa vật lý, giải tích (Câu 13–30)

**Câu 13.** Hệ thức $K_\text{avg} = \tfrac32kT$ cho thấy, ở cùng một nhiệt độ:

- A. Mọi khí lý tưởng có cùng động năng tịnh tiến trung bình trên mỗi phân tử.
- B. Khí nặng hơn có động năng tịnh tiến trung bình mỗi phân tử lớn hơn.
- C. Mọi khí lý tưởng có cùng tốc độ rms, bất kể khối lượng của phân tử khí.
- D. Khí nhiều nguyên tử có động năng tịnh tiến lớn hơn khí đơn nguyên tử.

**Câu 14.** Theo $v_\text{rms} = \sqrt{3RT/M}$, khi nhiệt độ tuyệt đối của một khí tăng 4 lần thì $v_\text{rms}$:

- A. Tăng 4 lần, vì tốc độ phân tử tỉ lệ thuận với nhiệt độ tuyệt đối của khí.
- B. Tăng 16 lần, vì động năng tỉ lệ với bình phương tốc độ phân tử.
- C. Tăng 2 lần, vì $v_\text{rms}$ tỉ lệ với căn bậc hai của nhiệt độ tuyệt đối.
- D. Giữ nguyên, vì khối lượng mol của khí không thay đổi khi nhiệt độ thay đổi.

**Câu 15.** Trong $p = \dfrac{nMv_\text{rms}^2}{3V}$, áp suất tỉ lệ với **bình phương** tốc độ vì:

- A. Áp suất là năng lượng trên thể tích, mà năng lượng luôn bậc hai theo tốc độ.
- B. Mỗi phân tử va vào cùng một thành hai lần trong mỗi lượt khứ hồi.
- C. Thừa số 3 ở mẫu số đã được bình phương khi lấy trung bình theo ba trục.
- D. Tốc độ quyết định cả động lượng truyền mỗi va chạm lẫn tần suất va chạm.

**Câu 16.** Theo $\lambda = \dfrac{1}{\sqrt2\,\pi d^2N/V}$, nếu đường kính phân tử tăng gấp đôi (giữ nguyên $N/V$) thì:

- A. $\lambda$ giảm một nửa, vì quãng đường tự do tỉ lệ nghịch với kích thước phân tử.
- B. $\lambda$ giảm bốn lần, vì tiết diện va chạm tỉ lệ với bình phương đường kính.
- C. $\lambda$ tăng gấp đôi, vì phân tử lớn hơn đi được xa hơn trước khi dừng.
- D. $\lambda$ giữ nguyên, vì quãng đường tự do chỉ phụ thuộc mật độ $N/V$.

**Câu 17.** Khi nhiệt độ của một khí tăng, đồ thị phân bố tốc độ Maxwell $P(v)$ thay đổi thế nào?

- A. Đỉnh cao lên và dời sang trái, vì phân tử dồn về các tốc độ thấp hơn.
- B. Đỉnh giữ nguyên độ cao, và cả đường cong chỉ tịnh tiến sang phải.
- C. Đỉnh dời sang phải và thấp xuống; diện tích dưới đường cong vẫn bằng 1.
- D. Diện tích dưới đường cong tăng lên, vì có thêm phân tử có tốc độ cao.

**Câu 18.** Với phân bố Maxwell, thứ tự đúng của ba tốc độ đặc trưng là:

- A. $v_P < v_\text{avg} < v_\text{rms}$, do phân bố có đuôi dài về phía tốc độ cao.
- B. $v_\text{avg} < v_P < v_\text{rms}$, vì tốc độ trung bình luôn nhỏ nhất trong ba.
- C. $v_\text{rms} < v_\text{avg} < v_P$, vì phép lấy căn làm giảm giá trị trung bình.
- D. $v_P = v_\text{avg} = v_\text{rms}$, vì phân bố Maxwell đối xứng quanh đỉnh.

**Câu 19.** Vì sao $C_p - C_V = R$ đối với khí lý tưởng?

- A. Ở áp suất không đổi, nội năng tăng nhiều hơn so với ở thể tích không đổi.
- B. Ở áp suất không đổi, một phần nhiệt cấp vào được dùng cho công giãn nở.
- C. Ở áp suất không đổi, khí có thêm bậc tự do quay nên nhận nhiều nhiệt hơn.
- D. Ở áp suất không đổi, nhiệt độ tăng chậm hơn vì phân tử va chạm ít hơn.

**Câu 20.** Với khí lý tưởng, hệ thức $\Delta E_\text{int} = nC_V\Delta T$ đúng cho:

- A. Chỉ quá trình đẳng tích, vì $C_V$ được định nghĩa ở thể tích không đổi.
- B. Chỉ quá trình đẳng tích và đẳng nhiệt, nơi khí không trao đổi công.
- C. Mọi quá trình chuẩn tĩnh, nhưng sai với giãn nở tự do vì không có đường.
- D. Mọi quá trình, vì nội năng khí lý tưởng là hàm trạng thái chỉ phụ thuộc $T$.

**Câu 21.** Với khí hai nguyên tử ở nhiệt độ phòng, tỉ số $\gamma = C_p/C_V$ bằng:

- A. $5/3$, vì mọi khí lý tưởng đều có ba bậc tự do tịnh tiến như nhau.
- B. $7/5$, vì $f = 5$ (3 tịnh tiến, 2 quay) cho $C_V = \tfrac52R$, $C_p = \tfrac72R$.
- C. $9/7$, vì phải tính đủ cả hai bậc tự do dao động ở mọi nhiệt độ, kể cả nhiệt độ phòng.
- D. $1$, vì khí hai nguyên tử có $C_p$ bằng đúng $C_V$ khi ở nhiệt độ phòng.

**Câu 22.** Tại cùng một điểm trên giản đồ $p$–$V$, đường đoạn nhiệt dốc hơn đường đẳng nhiệt vì:

- A. Đường đoạn nhiệt luôn ứng với nhiệt độ cao hơn mọi đường đẳng nhiệt.
- B. Khi đoạn nhiệt, khí nhận thêm nhiệt nên áp suất thay đổi nhanh hơn.
- C. Hệ số góc đoạn nhiệt là $-p/V$, còn của đẳng nhiệt là $-\gamma p/V$ với $\gamma < 1$.
- D. Khi giãn đoạn nhiệt, khí vừa loãng ra vừa lạnh đi nên $p$ giảm nhanh hơn.

**Câu 23.** Trong $W = nRT\ln(V_f/V_i)$, khi khí bị **nén** đẳng nhiệt thì:

- A. $W < 0$, vì $V_f < V_i$ làm logarit âm; môi trường thực hiện công lên khí.
- B. $W > 0$, vì nhiệt độ không đổi nên khí luôn sinh công dương ra ngoài.
- C. $W = 0$, vì nhiệt độ không đổi nên cả nội năng lẫn công đều bằng 0.
- D. $W < 0$, vì nén đẳng nhiệt làm nhiệt độ của khí giảm dần theo thời gian.

**Câu 24.** Biểu thức $\Delta S = nR\ln\dfrac{V_f}{V_i} + nC_V\ln\dfrac{T_f}{T_i}$ (Halliday Eq. 20-4) áp dụng được cho:

- A. Chỉ các quá trình thuận nghịch, vì nó được suy ra từ tích phân $\int dQ/T$.
- B. Chỉ quá trình đẳng nhiệt, vì khi đó số hạng chứa nhiệt độ bằng 0.
- C. Mọi quá trình giữa hai trạng thái của khí lý tưởng, vì $S$ là hàm trạng thái.
- D. Chỉ khí đơn nguyên tử, vì $C_V$ phải bằng $\tfrac32R$ thì công thức mới đúng.

**Câu 25.** Theo Halliday, **định luật II nhiệt động lực học** được phát biểu là:

- A. Entropy của mọi hệ, dù kín hay mở, luôn tăng trong mọi quá trình tự nhiên.
- B. Entropy của hệ kín (theo nghĩa Halliday) không bao giờ giảm: $\Delta S \ge 0$.
- C. Entropy của hệ kín giảm mỗi khi hệ trao đổi nhiệt với môi trường bên ngoài.
- D. Entropy của hệ kín giữ nguyên, vì năng lượng của hệ được bảo toàn.

**Câu 26.** Từ $\varepsilon_C = 1 - T_L/T_H$, muốn tăng hiệu suất Carnot thì cần:

- A. Tăng tỉ số $T_H/T_L$, tức tăng chênh lệch nhiệt độ tương đối giữa hai nguồn.
- B. Tăng lượng nhiệt $|Q_H|$ lấy vào trong mỗi chu trình, giữ nguyên hai nhiệt độ.
- C. Dùng chất công tác có nhiệt dung lớn hơn, giữ nguyên hai nhiệt độ.
- D. Tăng hiệu $T_H - T_L$, bất kể giá trị tuyệt đối của hai nhiệt độ.

**Câu 27.** Theo $K_C = \dfrac{T_L}{T_H - T_L}$, tủ lạnh Carnot hoạt động hiệu quả hơn khi:

- A. Nhiệt độ ngăn lạnh càng thấp, giữ nguyên nhiệt độ phòng bên ngoài.
- B. Nhiệt độ phòng càng cao, giữ nguyên nhiệt độ trong ngăn lạnh.
- C. Hiệu $T_H - T_L$ càng lớn, vì tủ có nhiều nhiệt hơn để vận chuyển.
- D. Hiệu $T_H - T_L$ càng nhỏ so với nhiệt độ $T_L$ của ngăn lạnh.

**Câu 28.** Theo Halliday, dây cao su bị kéo giãn có xu hướng co lại vì:

- A. Năng lượng liên kết hóa học tăng rất mạnh khi các chuỗi polymer bị kéo dài ra.
- B. Entropy tăng khi chuỗi duỗi thẳng, nên $dS/dx > 0$ kéo dây co lại.
- C. Entropy giảm khi chuỗi duỗi thẳng ($dS/dx < 0$), nên $F = -T\,dS/dx > 0$.
- D. Nhiệt độ dây giảm khi kéo, làm các phân tử hút nhau mạnh hơn trước.

**Câu 29.** Vì sao entropy Boltzmann được viết là $S = k\ln W$ thay vì $S = kW$?

- A. Số vi trạng thái của hai hệ độc lập ghép lại là tích, còn entropy phải cộng được.
- B. Vì $W$ luôn nhỏ hơn 1, nên phải lấy logarit thì entropy mới là một số dương.
- C. Vì logarit làm entropy giảm dần khi số vi trạng thái của hệ tăng lên.
- D. Vì định luật II yêu cầu entropy phải là một hàm tuyến tính theo số vi trạng thái $W$.

**Câu 30.** Với $N$ phân tử trong hộp chia đôi, cấu hình có $n_1$ phân tử ở nửa trái có số vi trạng thái:

- A. $W = N!/n_1!$, vì chỉ cần hoán vị các phân tử đang nằm ở nửa trái của hộp.
- B. $W = N!/(n_1!\,n_2!)$, là số cách chọn $n_1$ phân tử trong $N$ cho nửa trái.
- C. $W = 2^N$, vì mỗi phân tử có thể nằm ở một trong hai nửa của chiếc hộp.
- D. $W = n_1n_2$, vì mỗi phân tử bên trái ghép được với mỗi phân tử bên phải.

## I.3. Bài tập suy diễn công thức (Câu 31–45)

**Câu 31.** Trong dẫn xuất áp suất động học, thời gian giữa hai lần một phân tử đập vào **cùng một** thành vuông góc trục $x$ của hộp cạnh $L$ là:

- A. $L/v_x$, vì phân tử chỉ cần đi hết chiều dài hộp một lần.
- B. $2L/v$, với $v$ là tốc độ toàn phần của phân tử trong hộp.
- C. $2L/v_x$, vì phân tử phải đi tới thành đối diện rồi quay lại.
- D. $L/(2v_x)$, vì phân tử đập vào hai thành trong mỗi lượt đi.

**Câu 32.** Mỗi lần va chạm đàn hồi với thành vuông góc trục $x$, động lượng mà phân tử truyền cho thành có độ lớn:

- A. $mv_x$, vì phân tử dừng lại khi chạm thành rồi mới bật ra.
- B. $mv$, vì cả ba thành phần vận tốc đều đổi dấu khi va chạm.
- C. $2mv$, vì động lượng toàn phần của phân tử đổi chiều hoàn toàn.
- D. $2mv_x$, vì chỉ thành phần vuông góc với thành đổi dấu.

**Câu 33.** Kết hợp $p = \dfrac{nMv_\text{rms}^2}{3V}$ với $pV = nRT$, ta suy ra:

- A. $v_\text{rms} = \sqrt{RT/M}$, vì thừa số 3 bị triệt tiêu khi so sánh hai phương trình.
- B. $v_\text{rms} = \sqrt{3RT/M}$, bằng cách đồng nhất $\tfrac13nMv_\text{rms}^2$ với $nRT$.
- C. $v_\text{rms} = 3RT/M$, vì áp suất tỉ lệ bậc nhất với tốc độ phân tử.
- D. $v_\text{rms} = \sqrt{3kT/M}$, vì hằng số Boltzmann thay cho hằng số khí.

**Câu 34.** Từ $v_\text{rms} = \sqrt{3RT/M}$, động năng tịnh tiến trung bình một phân tử $K_\text{avg} = \tfrac12mv_\text{rms}^2$ bằng:

- A. $\tfrac12\dfrac{M}{N_A}\cdot\dfrac{3RT}{M} = \tfrac32kT$, vì $m = M/N_A$ và $R/N_A = k$.
- B. $\tfrac12M\cdot\dfrac{3RT}{M} = \tfrac32RT$, vì khối lượng của một phân tử bằng khối lượng mol $M$.
- C. $\tfrac32RT/N_A^2$, vì phải chia cho $N_A$ hai lần khi đổi sang phân tử.
- D. $\tfrac12mv_\text{rms} = \tfrac32kT$, vì động năng bậc nhất theo tốc độ.

**Câu 35.** Từ $E_\text{int} = \tfrac32nRT$ của khí đơn nguyên tử, nhiệt dung mol đẳng tích là:

- A. $C_V = \tfrac32RT$, vì nhiệt dung bằng nội năng của một mol khí.
- B. $C_V = \tfrac52R$, vì phải cộng thêm $R$ cho phần công giãn nở mà khí thực hiện.
- C. $C_V = \tfrac32R$, lấy đạo hàm $\tfrac1n\,dE_\text{int}/dT$ ở thể tích không đổi.
- D. $C_V = 3R$, vì mỗi bậc tự do đóng góp đúng một $R$ vào nhiệt dung mol của khí.

**Câu 36.** Dẫn xuất $pV^\gamma = \text{const}$ cho quá trình đoạn nhiệt chuẩn tĩnh bắt đầu từ:

- A. $pV = nRT$ với $T$ không đổi, rồi thay $T$ bằng một biểu thức của $V$.
- B. $Q = nC_p\,dT$, vì đoạn nhiệt là trường hợp riêng của quá trình đẳng áp.
- C. $dE_\text{int} = 0$, vì không có nhiệt trao đổi nên nội năng giữ nguyên.
- D. $nC_V\,dT = -p\,dV$, kết hợp với vi phân của $pV = nRT$ để khử $dT$.

**Câu 37.** Từ $pV^\gamma = \text{const}$ và $pV = nRT$, hệ thức giữa $T$ và $V$ trong quá trình đoạn nhiệt là:

- A. $TV^\gamma = \text{const}$, vì $T$ tỉ lệ thuận với $p$ trong mọi quá trình.
- B. $TV^{\gamma-1} = \text{const}$, sau khi thay $p = nRT/V$ vào $pV^\gamma$.
- C. $T/V^\gamma = \text{const}$, vì nhiệt độ tăng khi thể tích của khí tăng.
- D. $TV = \text{const}$, vì đoạn nhiệt là một dạng của quá trình đẳng nhiệt.

**Câu 38.** Công do khí lý tưởng thực hiện trong giãn nở đoạn nhiệt từ $T_i$ đến $T_f$ có thể suy ra bằng:

- A. $W = -\Delta E_\text{int} = nC_V(T_i - T_f)$, vì $Q = 0$ trong định luật I.
- B. $W = nRT\ln(V_f/V_i)$, vì công của khí lý tưởng luôn có dạng logarit.
- C. $W = p(V_f - V_i)$, vì áp suất trung bình đưa được ra ngoài tích phân.
- D. $W = 0$, vì quá trình đoạn nhiệt không trao đổi năng lượng nào.

**Câu 39.** Biến thiên entropy của $n$ mol khí lý tưởng khi giãn nở tự do từ $V_i$ đến $V_f$ được suy ra là:

- A. $\Delta S = 0$, vì $Q = 0$ nên $\int dQ/T$ lấy trên đường thực tế của quá trình bằng 0.
- B. $\Delta S = nC_V\ln(T_f/T_i)$, vì chỉ nhiệt độ quyết định entropy của khí.
- C. $\Delta S = Q/T$, với $Q$ là nhiệt cần cấp để đưa khí trở về thể tích ban đầu.
- D. $\Delta S = nR\ln(V_f/V_i)$, tính trên quá trình đẳng nhiệt thuận nghịch thay thế.

**Câu 40.** Một lượng nhiệt nhỏ $Q > 0$ truyền từ khối nóng ($T_H$) sang khối lạnh ($T_L$) trong hộp cách nhiệt. Biến thiên entropy tổng là:

- A. $Q/T_H + Q/T_L$, vì entropy của cả hai khối đều tăng.
- B. $Q(1/T_H - 1/T_L)$, dương vì khối nóng mất nhiều entropy hơn.
- C. $Q(1/T_L - 1/T_H)$, dương vì khối lạnh nhận nhiều entropy hơn.
- D. $0$, vì nhiệt khối nóng mất đúng bằng nhiệt khối lạnh nhận.

**Câu 41.** Để suy ra $\varepsilon_C = 1 - T_L/T_H$ từ điều kiện $\Delta S = 0$ sau một chu trình Carnot, ta dùng:

- A. $|Q_H|/T_H = |Q_L|/T_L$, rồi thay vào $\varepsilon = 1 - |Q_L|/|Q_H|$.
- B. $|Q_H|\,T_H = |Q_L|\,T_L$, rồi thay vào $\varepsilon = 1 - |Q_L|/|Q_H|$.
- C. $|Q_H| = |Q_L|$, vì entropy chất công tác giữ nguyên mỗi chu trình.
- D. $|W| = T_H - T_L$, vì công bằng hiệu nhiệt độ giữa hai nguồn nhiệt.

**Câu 42.** Từ $K = |Q_L|/|W|$ và $|W| = |Q_H| - |Q_L|$, hệ số làm lạnh của tủ lạnh Carnot là:

- A. $K_C = \dfrac{T_H}{T_H - T_L}$, vì nhiệt có ích của tủ lạnh là nhiệt nhả cho nguồn nóng.
- B. $K_C = \dfrac{T_L}{T_H - T_L}$, sau khi dùng tỉ số Carnot $|Q_H|/|Q_L| = T_H/T_L$.
- C. $K_C = 1 - \dfrac{T_L}{T_H}$, vì hệ số làm lạnh bằng hiệu suất Carnot.
- D. $K_C = \dfrac{T_L}{T_H}$, vì tủ lạnh chỉ phụ thuộc tỉ lệ hai nhiệt độ.

**Câu 43.** Halliday chứng minh không động cơ thực nào có hiệu suất vượt $\varepsilon_C$ bằng cách:

- A. Tính trực tiếp hiệu suất của mọi loại động cơ thực rồi so sánh với $\varepsilon_C$.
- B. Chỉ ra động cơ thực luôn có ma sát, nên hiệu suất luôn thấp hơn $\varepsilon_C$.
- C. Ghép động cơ giả định X với tủ lạnh Carnot, thu được một tủ lạnh hoàn hảo.
- D. Dùng định luật I để chỉ ra công sinh ra luôn nhỏ hơn nhiệt cấp vào.

**Câu 44.** Theo cách nhìn thống kê, khi $N$ phân tử giãn nở tự do từ một nửa hộp ra cả hộp, biến thiên entropy là:

- A. $\Delta S = k\ln2$, vì mỗi phân tử có hai lựa chọn nhưng chỉ tính một lần.
- B. $\Delta S = Nk$, vì mỗi phân tử đóng góp đúng một đơn vị $k$ vào entropy.
- C. $\Delta S = k\ln N!$, vì số vi trạng thái cuối bằng $N!$ cách hoán vị.
- D. $\Delta S = k\ln W_f \approx Nk\ln2 = nR\ln2$, dùng xấp xỉ Stirling.

**Câu 45.** Áp dụng $\ln n! \approx n\ln n - n$, đại lượng $\ln\dfrac{N!}{[(N/2)!]^2}$ xấp xỉ bằng:

- A. $N\ln N$, vì các số hạng chứa $N/2$ triệt tiêu hoàn toàn với nhau.
- B. $N\ln2$, sau khi thay xấp xỉ Stirling cho từng giai thừa rồi rút gọn.
- C. $\tfrac N2\ln2$, vì chỉ một nửa số phân tử đổi vị trí khi khí giãn nở.
- D. $\ln2$, vì mọi phân tử có cùng hai lựa chọn nên chỉ tính một lần.

## I.4. Mở rộng ý tưởng vật lý sang nền tảng giải tích (Câu 46–60)

**Câu 46.** Về mặt giải tích, công $W = \int_{V_i}^{V_f}p\,dV$ trên giản đồ $p$–$V$ là:

- A. Diện tích có dấu dưới đường quá trình, đổi dấu khi đi theo chiều ngược lại.
- B. Độ dốc của đường quá trình tại điểm cuối, nhân với thể tích cuối của khí.
- C. Diện tích luôn dương dưới đường cong, bất kể chiều diễn ra của quá trình đó.
- D. Giá trị trung bình của áp suất trên đường đi, nhân với thể tích ban đầu.

**Câu 47.** Vì sao khái niệm "nhiệt lượng chứa trong một vật" là vô nghĩa về mặt giải tích?

- A. Vì nhiệt luôn bằng 0 đối với khí lý tưởng khi nhiệt độ của khí giữ không đổi.
- B. Vì nhiệt có thể mang dấu âm, nên không thể là một đại lượng được chứa trong vật.
- C. Vì nhiệt là vectơ, trong khi mọi hàm trạng thái đều là vô hướng.
- D. Vì $\delta Q$ là vi phân không toàn phần: tích phân của nó phụ thuộc đường đi.

**Câu 48.** Với $\delta Q = nC_V\,dT + \dfrac{nRT}{V}dV$, chia cho $T$ cho ta một vi phân toàn phần vì:

- A. Chia cho $T$ làm cả hai hệ số trở thành hằng số, nên dạng vi phân hiển nhiên là toàn phần.
- B. Chia cho $T$ loại bỏ hẳn số hạng chứa $dV$, nên chỉ còn lại vi phân theo một biến $T$.
- C. Sau khi chia, $\partial(nC_V/T)/\partial V = 0 = \partial(nR/V)/\partial T$: đạt điều kiện đạo hàm chéo.
- D. Chia cho $T$ đổi đơn vị sang J/K, mà mọi đại lượng có đơn vị J/K đều là hàm trạng thái.

**Câu 49.** Công thực của một chu trình bằng diện tích miền bao trên giản đồ $p$–$V$ là hệ quả của:

- A. Định lý giá trị trung bình, vì áp suất trung bình nhân với thể tích chính là công.
- B. Định lý Green, biến tích phân đường $\oint p\,dV$ thành tích phân kép trên miền.
- C. Định lý Pythagoras, vì miền bao được chia thành các tam giác vuông nhỏ.
- D. Quy tắc L'Hôpital, vì công là giới hạn của tỉ số hai đại lượng nhỏ.

**Câu 50.** Lập luận đại số tuyến tính nào chứng minh $\langle v_x^2\rangle = \tfrac13\langle v^2\rangle$ từ tính đẳng hướng?

- A. Vết của ma trận $\langle\vec v\,\vec v^{\mathsf T}\rangle$ bằng $\langle v^2\rangle$, và đẳng hướng buộc ma trận này là $\sigma^2\mathbb 1$.
- B. Định thức của ma trận $\langle\vec v\,\vec v^{\mathsf T}\rangle$ bằng $\langle v^2\rangle^3$, nên mỗi thành phần là căn bậc ba.
- C. Vectơ vận tốc của mỗi phân tử, tại mọi thời điểm, luôn có ba thành phần bằng nhau về độ lớn.
- D. Trung bình của $v_x$ bằng 0 do đối xứng, nên bình phương của nó bằng một phần ba của $v^2$.

**Câu 51.** Thừa số $4\pi v^2$ trong phân bố Maxwell $P(v)$ có ý nghĩa giải tích là:

- A. Hệ số chuẩn hóa được chọn để diện tích dưới đường cong bằng đúng $4\pi$.
- B. Động năng của phân tử, vì năng lượng tỉ lệ với bình phương tốc độ.
- C. Xác suất để phân tử đi theo một hướng cố định cho trước trong không gian ba chiều.
- D. Diện tích mặt cầu bán kính $v$ trong không gian vận tốc (từ Jacobian tọa độ cầu).

**Câu 52.** Từ hai giả thiết của Maxwell (các thành phần vận tốc độc lập, và phân bố đẳng hướng), suy ra mật độ $f(v_x)$ có dạng:

- A. Hàm tuyến tính theo $v_x$, vì tổng các bình phương thành phần là một hàm tuyến tính.
- B. Hàm hằng, vì mọi hướng trong không gian là tương đương với nhau.
- C. $f(v_x) \propto e^{-\beta v_x^2}$, vì $\ln f$ phải cộng tính theo $v_x^2$ (phương trình Cauchy).
- D. $f(v_x) \propto 1/v_x^2$, vì phân tử có tốc độ lớn hiếm gặp hơn phân tử có tốc độ nhỏ.

**Câu 53.** Vì sao năng lượng trung bình của một số hạng $\tfrac12ax^2$ theo trọng số Boltzmann bằng $\tfrac12kT$, bất kể hệ số $a$?

- A. Đổi biến $y = \sqrt a\,x$ làm $a$ biến mất khỏi tỉ số hai tích phân Gauss.
- B. Vì $a$ luôn bằng khối lượng phân tử, và khối lượng này bị triệt tiêu ở mẫu số.
- C. Vì tích phân Gauss bằng 0 khi lấy trên toàn trục số thực đối xứng.
- D. Vì số hạng bậc hai luôn có năng lượng nhỏ hơn mọi số hạng bậc cao.

**Câu 54.** Với dao động tử lượng tử, $\langle E\rangle = \dfrac{\hbar\omega}{e^{\hbar\omega/kT} - 1}$. Khi $kT \ll \hbar\omega$:

- A. $\langle E\rangle \to kT$, nên bậc tự do dao động vẫn đóng góp đầy đủ như cổ điển.
- B. $\langle E\rangle \to 0$ theo hàm mũ, nên bậc tự do dao động bị "đóng băng".
- C. $\langle E\rangle \to \hbar\omega$, nên mỗi mode dao động giữ đúng một lượng tử năng lượng.
- D. $\langle E\rangle \to \infty$, vì mẫu số tiến về 0 khi nhiệt độ giảm rất thấp.

**Câu 55.** Hệ thức $\dfrac{\partial(T,S)}{\partial(p,V)} = 1$ có hệ quả hình học là:

- A. Nhiệt độ và áp suất luôn bằng nhau về giá trị trong mọi trạng thái.
- B. Entropy và thể tích tỉ lệ thuận với nhau trong mọi quá trình thuận nghịch của khí.
- C. Diện tích của một chu trình trên giản đồ $T$–$S$ bằng diện tích trên giản đồ $p$–$V$.
- D. Hiệu suất của mọi chu trình đều như nhau khi được vẽ trên giản đồ $T$–$S$ thay cho $p$–$V$.

**Câu 56.** Áp dụng xấp xỉ Stirling, $\ln\dfrac{N!}{n_1!\,n_2!} \approx N\,H(p)$ với $p = n_1/N$, trong đó $H(p)$ là:

- A. $p\ln p + (1-p)\ln(1-p)$, một đại lượng luôn dương khi $0 < p < 1$.
- B. $\ln p + \ln(1-p)$, tổng logarit xác suất của hai nửa hộp.
- C. $p(1-p)$, phương sai của phân bố nhị thức chuẩn hóa theo $N$.
- D. $-p\ln p - (1-p)\ln(1-p)$, entropy Shannon của một biến nhị phân.

**Câu 57.** Độ rộng tương đối của phân bố cấu hình quanh $n_1/N = \tfrac12$ tỉ lệ với $1/\sqrt N$. Hệ quả là:

- A. Với $N$ cỡ $10^{23}$, một lệch đáng kể khỏi "chia đều" gần như không bao giờ xảy ra.
- B. Với $N$ lớn, phân bố rộng ra nên mọi cấu hình có xác suất gần như nhau.
- C. Với $N$ lớn, cấu hình mọi phân tử dồn về một nửa trở thành hay gặp nhất.
- D. Độ rộng không phụ thuộc $N$, vì mỗi vi trạng thái luôn có xác suất xảy ra bằng nhau.

**Câu 58.** Theo cách tiếp cận tiên đề của Carathéodory, sự tồn tại của entropy được suy ra từ:

- A. Hiệu suất của động cơ Carnot, được đo bằng thực nghiệm trên rất nhiều chất khí khác nhau.
- B. Tiên đề: gần mỗi trạng thái có những trạng thái không tới được bằng quá trình đoạn nhiệt.
- C. Phương trình trạng thái khí lý tưởng, vốn được coi là đúng cho mọi chất ở mọi điều kiện.
- D. Phân bố Maxwell, vì entropy chỉ định nghĩa được cho khí ở cân bằng nhiệt.

**Câu 59.** Phương trình vi phân $\dfrac{dp}{p} + \gamma\dfrac{dV}{V} = 0$ sau khi tích phân cho:

- A. $p + \gamma V = \text{const}$, vì tích phân của $dp/p$ bằng $p$.
- B. $p/V^\gamma = \text{const}$, vì hai số hạng cùng dấu nên phải chia cho nhau.
- C. $pV^\gamma = \text{const}$, vì $\ln p + \gamma\ln V = \text{const}$, rồi lấy mũ hai vế.
- D. $p^\gamma V = \text{const}$, vì hệ số $\gamma$ chuyển sang biến còn lại khi tích phân.

**Câu 60.** Với khí lý tưởng, tích $\left(\dfrac{\partial p}{\partial V}\right)_T\left(\dfrac{\partial V}{\partial T}\right)_p\left(\dfrac{\partial T}{\partial p}\right)_V$ bằng:

- A. $+1$, vì ba đạo hàm riêng giản ước nhau như các phân số thông thường.
- B. $0$, vì một trong ba đạo hàm riêng của khí lý tưởng luôn bằng 0.
- C. $nR$, vì mỗi đạo hàm riêng đóng góp một thừa số hằng số khí.
- D. $-1$, do ba biến bị ràng buộc bởi một phương trình trạng thái.

---

# PHẦN II — XÁC MINH MỆNH ĐỀ: ĐÚNG / SAI / KHÔNG XÁC ĐỊNH (Câu 61–100)

> Với mỗi mệnh đề, chọn **Đ**, **S** hoặc **KXĐ** theo quy ước ở đầu đề. Chỉ dùng dữ kiện có trong câu cùng lý thuyết của Chương 19–20; không tự bổ sung giả thiết.

## II.1. Công thức và ý nghĩa vật lý, giải tích (Câu 61–70)

**Câu 61.** Ở cùng nhiệt độ, tốc độ rms của phân tử H₂ xấp xỉ gấp 4 lần của phân tử O₂, vì khối lượng mol của O₂ xấp xỉ gấp 16 lần của H₂.

**Câu 62.** Một mẫu khí lý tưởng đi từ trạng thái $i$ đến trạng thái $f$, với $T_f > T_i$. Nhiệt lượng mà khí nhận được trong quá trình này là một số dương.

**Câu 63.** Trong mọi quá trình của khí lý tưởng, nhiệt nhận vào được tính bằng $Q = nC_V\Delta T$.

**Câu 64.** Với khí lý tưởng, độ dốc của đường đoạn nhiệt qua một điểm trên giản đồ $p$–$V$ bằng $\gamma$ lần độ dốc của đường đẳng nhiệt qua cùng điểm đó.

**Câu 65.** Theo phân bố Maxwell, tốc độ có xác suất lớn nhất $v_P$ lớn hơn tốc độ trung bình $v_\text{avg}$ của các phân tử.

**Câu 66.** Bình A và bình B chứa khí lý tưởng ở cùng nhiệt độ. Áp suất trong bình A lớn hơn áp suất trong bình B.

**Câu 67.** Ở cùng nhiệt độ, động năng tịnh tiến trung bình của một nguyên tử argon bằng động năng tịnh tiến trung bình của một nguyên tử heli.

**Câu 68.** Entropy của một mẫu khí lý tưởng phụ thuộc vào quá trình mà khí đã trải qua để đến trạng thái hiện tại.

**Câu 69.** Một mẫu khí lý tưởng ở nhiệt độ ban đầu $T$ giãn nở từ thể tích $V$ đến $2V$. Công mà khí thực hiện lớn hơn $nRT\ln2$.

**Câu 70.** Trong một chu trình hoàn chỉnh của động cơ nhiệt, công thực sinh ra bằng hiệu giữa nhiệt nhận từ nguồn nóng và nhiệt nhả cho nguồn lạnh.

## II.2. Ứng dụng lý thuyết vào tình huống thực tế (Câu 71–80)

**Câu 71.** Khi bơm xe đạp bằng cách nén nhanh, ống bơm nóng lên hoàn toàn do ma sát giữa pít-tông và thành ống, còn không khí bên trong giữ nguyên nhiệt độ.

**Câu 72.** Động cơ diesel đốt được nhiên liệu mà không cần bugi, vì không khí bị nén gần như đoạn nhiệt với tỉ số nén lớn nên nóng tới nhiệt độ tự bốc cháy của nhiên liệu.

**Câu 73.** Một nhà máy nhiệt điện hoạt động giữa nguồn nóng 800 K và nguồn lạnh 300 K. Hiệu suất thực tế của nhà máy này lớn hơn 40%.

**Câu 74.** Một nhà sáng chế tuyên bố động cơ của mình hoạt động giữa nguồn 500 K và nguồn 300 K, đạt hiệu suất 45%. Tuyên bố này phù hợp với định luật II.

**Câu 75.** Theo biểu thức $K_C$, đặt tủ lạnh ở nơi thoáng mát giúp tủ làm việc hiệu quả hơn so với đặt cạnh bếp nóng (giữ nguyên nhiệt độ ngăn lạnh).

**Câu 76.** Hai chiếc tủ lạnh hoạt động trong cùng một căn phòng. Chiếc có ngăn đông lạnh hơn tiêu thụ nhiều điện năng hơn mỗi ngày.

**Câu 77.** Nước đông thành đá trong tủ lạnh có entropy giảm; vì vậy quá trình làm đá trong tủ lạnh vi phạm định luật II.

**Câu 78.** Kéo nhanh một dây cao su dày rồi áp lên môi, ta thấy dây ấm lên; hiện tượng này phù hợp với việc entropy cấu hình của chuỗi polymer giảm khi bị kéo.

**Câu 79.** Khí quyển Trái Đất gần như không còn H₂ vì mọi phân tử H₂ ở tầng cao đều có tốc độ vượt tốc độ thoát 11.2 km/s.

**Câu 80.** Nhiệt độ không khí ở đỉnh một ngọn núi cao 2000 m thấp hơn nhiệt độ ở chân núi đúng 19.6 °C.

## II.3. Miền áp dụng và giới hạn giả thiết (Câu 81–90)

**Câu 81.** Phương trình $pV^\gamma = \text{const}$ áp dụng cho quá trình vừa đoạn nhiệt vừa chuẩn tĩnh của khí lý tưởng có $\gamma$ không đổi.

**Câu 82.** Công thức $W = nRT\ln(V_f/V_i)$ áp dụng được cho giãn nở tự do của khí lý tưởng, vì nhiệt độ đầu và cuối bằng nhau.

**Câu 83.** Một mẫu khí thực ở nhiệt độ phòng tuân theo $pV = nRT$ với sai số dưới 1%.

**Câu 84.** Giá trị $C_V = \tfrac72R$ cho khí hai nguyên tử theo định lý phân đều chỉ đạt được ở nhiệt độ đủ cao để các bậc tự do dao động được kích hoạt, và trước khi phân tử bị phân ly.

**Câu 85.** Định luật II khẳng định entropy của mọi hệ, kể cả hệ trao đổi nhiệt với môi trường, luôn tăng hoặc giữ nguyên.

**Câu 86.** Biểu thức $\lambda = \dfrac{1}{\sqrt2\,\pi d^2N/V}$ dựa trên mô hình quả cầu cứng, trong đó hai phân tử va chạm khi tâm của chúng cách nhau một khoảng bằng đường kính $d$.

**Câu 87.** Một chu trình động cơ gồm hai đẳng nhiệt ở $T_H$, $T_L$ và hai đẳng tích. Hiệu suất của chu trình này bằng $1 - T_L/T_H$.

**Câu 88.** Biểu thức $\Delta S = Q/T$ áp dụng được cho mọi quá trình trong đó hệ trao đổi nhiệt $Q$ ở nhiệt độ $T$, kể cả khi quá trình không thuận nghịch.

**Câu 89.** Phân bố Maxwell được suy ra với giả thiết khí ở cân bằng nhiệt; với plasma không cân bằng trong buồng phún xạ, phân bố tốc độ có thể lệch đáng kể khỏi dạng Maxwell.

**Câu 90.** Một hệ có entropy giảm trong một quá trình. Quá trình đó vi phạm định luật II.

## II.4. Bài tập suy diễn công thức (Câu 91–100)

**Câu 91.** Từ $\varepsilon = 1 - |Q_L|/|Q_H|$ và $|Q_H|/T_H = |Q_L|/T_L$, suy ra hiệu suất Carnot bằng $T_L/T_H$.

**Câu 92.** Từ $\Delta E_\text{int} = Q - W$ và $\Delta E_\text{int} = 0$ sau một chu trình, suy ra công thực của chu trình bằng nhiệt thực mà chất công tác nhận vào.

**Câu 93.** Một mẫu khí lý tưởng đi từ trạng thái $i$ đến $f$, với $T_f = T_i$ và $p_iV_i = p_fV_f$. Quá trình đưa khí từ $i$ đến $f$ là một quá trình đẳng nhiệt.

**Câu 94.** Thay $p = nRT/V$ vào $pV^\gamma = \text{const}$, ta được $TV^\gamma = \text{const}$.

**Câu 95.** Từ $C_V = \tfrac f2R$ và $C_p = C_V + R$, suy ra $\gamma = 1 + \tfrac2f$, nên $\gamma$ giảm khi số bậc tự do tăng.

**Câu 96.** Một tủ lạnh có hệ số làm lạnh $K = 4$ hoạt động giữa ngăn lạnh và căn phòng. Tủ lạnh này là một tủ lạnh Carnot.

**Câu 97.** Từ $W = \dfrac{N!}{n_1!\,n_2!}$, cấu hình có tất cả $N$ phân tử ở nửa trái của hộp có số vi trạng thái bằng $N!$.

**Câu 98.** Áp dụng $\Delta S = nR\ln\dfrac{V_f}{V_i} + nC_V\ln\dfrac{T_f}{T_i}$ cho giãn nở đoạn nhiệt thuận nghịch ($TV^{\gamma-1} = \text{const}$), hai số hạng triệt tiêu nhau nên $\Delta S = 0$.

**Câu 99.** Một mẫu khí lý tưởng đi từ trạng thái $i$ đến $f$ và entropy của khí tăng. Quá trình đó là quá trình không thuận nghịch.

**Câu 100.** Từ $F = -T\,dS/dx$: khi làm nóng một dây cao su đang treo vật nặng (giữ nguyên $dS/dx$), lực đàn hồi giảm nên dây giãn dài thêm.

---

*Hết đề. Đáp án và diễn giải chi tiết: `TracNghiem_Ch19-20_DapAn.md`.*
