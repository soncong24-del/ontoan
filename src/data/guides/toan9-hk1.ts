export type GuideBlock = {
  id: string;
  heading: string;
  body: string;
  figure?: string;
  solution?: string;
  answer?: string;
  flag?: string;
};

export type StudyGuide = {
  slug: string;
  title: string;
  school: string;
  year: string;
  grade: "9";
  summary: string;
  blocks: GuideBlock[];
};

export const toan9Hk1: StudyGuide = {
  slug: "de-cuong-hk1-toan-9-chu-van-an-2026",
  title: "Đề cương ôn tập HK1 Toán 9 THCS Chu Văn An 2026–2027",
  school: "Trường Tiểu học & THCS Chu Văn An, Hà Nội",
  year: "Năm học 2026–2027",
  grade: "9",
  summary:
    "Hướng dẫn ôn tập học kì I môn Toán lớp 9 của Trường Tiểu học và THCS Chu Văn An: kiến thức trọng tâm và bài tập tham khảo từ Bài 1 đến bài bãi tắm cuối, trước phần Ngữ văn.",
  blocks: [
    {
      id: "kt-ds",
      heading: "I. Kiến thức trọng tâm — A. Đại số",
      body: `1. Hệ phương trình bậc nhất hai ẩn.\n2. Phương trình quy về phương trình bậc nhất một ẩn.\n3. Bất phương trình bậc nhất một ẩn.\n4. Căn thức.`,
    },
    {
      id: "kt-hh",
      heading: "I. Kiến thức trọng tâm — B. Hình học",
      body: `1. Tỉ số lượng giác của góc nhọn. Ứng dụng của tỉ số lượng giác của góc nhọn.\n2. Một số hệ thức về cạnh và góc trong tam giác vuông.\n3. Đường tròn. Cung và dây của một đường tròn. Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên.\n4. Vị trí tương đối của đường thẳng và đường tròn. Vị trí tương đối của hai đường tròn.`,
    },
    {
      id: "b1",
      heading: "Bài 1. Giải các hệ phương trình",
      body: String.raw`a) $\begin{cases}2x-3y=1\\ x+3y=2\end{cases}$
b) $\begin{cases}(x+1)(y-1)=xy+1\\ (x-3)(y+2)=xy-3\end{cases}$
c) $\begin{cases}\dfrac{5x}{3}-\dfrac{2y}{5}=19\\ 4x+\dfrac{3y}{2}=21\end{cases}$
d) $\begin{cases}\dfrac{15}{x}-\dfrac{7}{y}=9\\ \dfrac{4}{x}+\dfrac{9}{y}=35\end{cases}$`,
      solution: String.raw`a) Từ phương trình sau, $x=2-3y$. Thế vào phương trình đầu: $4-9y=1$, $y=\dfrac{1}{3}$, $x=1$.
b) Khai triển được $y-x=2$ và $2x-3y=3$. Thế $y=x+2$: $x=-9$, $y=-7$.
c) Nhân phương trình đầu với $15$, phương trình sau với $2$: $25x-6y=285$ và $8x+3y=42$. Suy ra $x=9$, $y=-10$.
d) Đặt $u=\dfrac{1}{x}$, $v=\dfrac{1}{y}$: $15u-7v=9$, $4u+9v=35$. Được $u=2$, $v=3$.`,
      answer: String.raw`a) $(1;\frac{1}{3})$; b) $(-9;-7)$; c) $(9;-10)$; d) $x=\frac{1}{2}$, $y=\frac{1}{3}$.`,
    },
    {
      id: "b2",
      heading: "Bài 2. Giải các phương trình, bất phương trình",
      body: String.raw`a) $(x-1)^2=x(x+3)$
b) $x^2+3x-10=0$
c) $\dfrac{(x-5)^2}{9}-(x+2)^2=0$
d) $\dfrac{2x-5}{x+4}+\dfrac{x}{4-x}=\dfrac{-17x+56}{x^2-16}$
e) $3x-8<4x-12$
f) $\dfrac{x-1}{4}-1>\dfrac{x+1}{3}+8$`,
      solution: String.raw`a) $x^2-2x+1=x^2+3x$ nên $1=5x$, $x=\dfrac{1}{5}$.
b) $(x+5)(x-2)=0$, $x=-5$ hoặc $x=2$.
c) $\left(\dfrac{x-5}{3}-(x+2)\right)\left(\dfrac{x-5}{3}+x+2\right)=0$. Nghiệm $x=-\dfrac{1}{2}$ và $x=-\dfrac{11}{4}$.
d) Điều kiện $x\neq\pm 4$. Quy đồng mẫu $(x-4)(x+4)$ được một phương trình bậc nhất. Nghiệm cần thử lại điều kiện.
e) $-8+12<4x-3x$, $x>4$.
f) Quy đồng $12$: $3(x-1)-12>4(x+1)+96$, $3x-15>4x+100$, $x<-115$.`,
      answer: String.raw`a) $x=\dfrac{1}{5}$; b) $x\in\{-5;2\}$; e) $x>4$; f) $x<-115$. Ý c, d xem lời giải.`,
      flag: "Ý d trên ảnh hơi nhòe ở tử thức; đã chép theo chữ in đọc được.",
    },
    {
      id: "b3",
      heading: "Bài 3. Rút gọn và xét biểu thức A",
      body: String.raw`Cho $A=\dfrac{\sqrt{x+1}}{\sqrt{x-1}}+\dfrac{\sqrt{x-1}}{\sqrt{x+1}}-\dfrac{3\sqrt{x+1}}{x-1}$ với $x\ge 0$, $x\neq 1$.
a) Chứng minh $A=\dfrac{2\sqrt{x-1}}{\sqrt{x+1}}$.
b) Tìm $x$ để $A=-\dfrac{1}{2}$.
c) Tính $A$ khi $x=4-2\sqrt{3}$.
d) Tìm $x$ để $A<1$.
e) Tìm $x$ nguyên để $A$ nguyên.
f) Tìm $x$ để $A$ có giá trị nhỏ nhất.`,
      solution: String.raw`Điều kiện $x>1$. Đặt $t=\sqrt{\dfrac{x-1}{x+1}}$, $0<t<1$. Biểu thức quy về một hàm theo $t$ sau khi trục mẫu. Các ý b, d, e, f giải trên $x>1$.`,
      flag: "Chữ in của Bài 3 đọc được. Lời giải từng ý để ở dạng hướng dẫn, chưa triển khai hết sáu câu.",
    },
    {
      id: "b8",
      heading: "Bài 8. Ô tô đi và về",
      body: "Một ô tô xuất phát từ tỉnh A và đi đến tỉnh B với vận tốc 55 km/h. Sau khi đến B, ô tô quay trở về tỉnh A với vận tốc 40 km/h. Tính thời gian của ô tô lúc đi và lúc về, biết tổng thời gian cả đi lẫn về là 9,5 giờ.",
      solution: "Gọi quãng đường là d km. d/55 + d/40 = 9,5 nên d = 220. Thời gian đi là 4 giờ, thời gian về là 5,5 giờ.",
      answer: "Đi 4 giờ, về 5,5 giờ.",
    },
    {
      id: "b9",
      heading: "Bài 9. Tam giác vuông",
      body: "Cho một tam giác vuông. Nếu tăng mỗi cạnh góc vuông lên 2 cm thì diện tích tăng 17 cm². Nếu giảm cạnh góc vuông thứ nhất đi 3 cm, cạnh còn lại giảm đi 1 cm thì diện tích giảm 11 cm². Tìm độ dài hai cạnh góc vuông.",
      solution: "Gọi hai cạnh là a, b. Điều kiện thứ nhất cho a+b=15. Điều kiện thứ hai cho a+3b=25. Suy ra b=5, a=10.",
      answer: "10 cm và 5 cm.",
    },
    {
      id: "b10",
      heading: "Bài 10. Tiền thưởng",
      body: "Một xí nghiệp dự định chia đều 12 600 000 đồng để thưởng cho các công nhân tham gia hội thao nhân ngày thành lập. Khi đến ngày hội thao, chỉ có 80% số công nhân tham gia, vì thế mỗi người tham gia được nhận thêm 105 000 đồng. Tính số công nhân dự định chia lúc đầu.",
      solution: "Tổng tiền không đổi. Khi chỉ còn 80% số người, mỗi suất tăng thêm một phần tư suất ban đầu. Suất ban đầu là 420 000 đồng, số người là 12 600 000 / 420 000 = 30.",
      answer: "30 người.",
    },
    {
      id: "b13",
      heading: "Bài 13. Tiền gửi tiết kiệm",
      body: "Cô Nga gửi tiền tiết kiệm kỳ hạn 12 tháng, lãi suất 6,5%/năm. Cô Nga dự tính tổng số tiền nhận được sau 12 tháng không dưới 320 000 000 đồng. Hỏi số tiền ít nhất cô Nga phải gửi (làm tròn đến đơn vị nghìn đồng).",
      solution: "Tính lãi đơn một năm: số tiền gửi P thỏa P × 1,065 ≥ 320 000 000. P ≥ 300 469 484, làm tròn lên đến nghìn đồng để vẫn đủ điều kiện là 300 470 000 đồng.",
      answer: "300 470 000 đồng.",
      flag: "Lời giải dùng lãi đơn cả năm, đúng kiểu bài lớp 9. Nếu ngân hàng tính lãi kép theo tháng thì số tiền gửi sẽ khác.",
    },
    {
      id: "b14",
      heading: "Bài 14. Tàu ngầm",
      body: String.raw`Một chiếc tàu ngầm đang ở trên mặt biển bắt đầu lặn xuống, đường đi chuyển tạo với mặt nước một góc $20^\circ$. Hỏi khi đạt độ sâu $300\,\mathrm{m}$ so với mặt nước biển thì quãng đường tàu đã di chuyển dài bao nhiêu mét (làm tròn kết quả đến hàng đơn vị)?`,
      figure: "/de-cuong/tau-ngam.svg",
      solution: String.raw`Trong tam giác vuông, độ sâu là cạnh đối góc $20^\circ$, quãng đường là cạnh huyền $AB$. $\sin 20^\circ=\dfrac{300}{AB}$, nên $AB=\dfrac{300}{\sin 20^\circ}\approx 877$.`,
      answer: "877 m.",
    },
    {
      id: "b15",
      heading: "Bài 15. Ngọn đèn biển",
      body: String.raw`Từ đỉnh $A$ của một ngọn đèn biển cao $45\,\mathrm{m}$ so với mặt nước biển, người ta nhìn thấy một con tàu ở vị trí $B$ dưới góc $36^\circ$ so với phương nằm ngang. Hỏi khoảng cách từ tàu đến chân ngọn đèn biển là bao nhiêu mét (làm tròn kết quả đến hàng phần mười)?`,
      figure: "/de-cuong/den-bien.svg",
      solution: String.raw`$\tan 36^\circ=\dfrac{45}{BH}$, nên $BH=\dfrac{45}{\tan 36^\circ}\approx 61{,}9$.`,
      answer: "61,9 m.",
    },
    {
      id: "b16",
      heading: "Bài 16. Vành mũ",
      body: String.raw`Một chiếc mũ của nhà ảo thuật có phần vành mũ được giới hạn bởi hai đường tròn đồng tâm. Đường kính đường tròn lớn (mép ngoài của vành mũ) là $35\,\mathrm{cm}$, chiều rộng vành mũ là $10\,\mathrm{cm}$. Hãy tính diện tích vải cần dùng để làm phần vành mũ (kết quả làm tròn đến hàng đơn vị của cm$^2$).`,
      figure: "/de-cuong/vanh-mu.svg",
      solution: String.raw`Bán kính ngoài $17{,}5\,\mathrm{cm}$, bán kính trong $7{,}5\,\mathrm{cm}$. Diện tích vành $S=\pi(17{,}5^2-7{,}5^2)=250\pi$. Lấy $\pi\approx 3{,}14$ thì $S\approx 785$.`,
      answer: "785 cm².",
    },
    {
      id: "b17",
      heading: "Bài 17. Vườn hoa hình quạt",
      body: String.raw`Trong khuôn viên nhà bác Hoa có một vườn hoa dạng hình quạt tròn $OAB$, được giới hạn bởi hai bán kính $OA$, $OB$ và cung tròn $\overset{\frown}{AB}$. Biết $OA=OB=3\,\mathrm{m}$ và $\widehat{AOB}=75^\circ$. Lấy $\pi\approx 3{,}14$.
a) Bác Hoa muốn làm hàng rào gỗ viền dọc theo đường bao quanh vườn hoa gồm hai bán kính $OA$, $OB$ và cung $\overset{\frown}{AB}$. Tính tổng chiều dài đường hàng rào gỗ cần sử dụng (kết quả làm tròn đến hàng phần trăm của mét).
b) Bác Hoa thuê nhân công trồng hoa phủ kín diện tích vườn với đơn giá $150\,000$ đồng/m$^2$. Tính số tiền bác Hoa cần trả (kết quả làm tròn đến đơn vị trăm nghìn đồng).`,
      figure: "/de-cuong/vuon-quat.svg",
      solution: String.raw`a) Cung $AB=\dfrac{75}{360}\cdot 2\pi\cdot 3\approx 3{,}93\,\mathrm{m}$. Hàng rào $=6+3{,}93=9{,}93\,\mathrm{m}$.
b) Diện tích quạt $\dfrac{75}{360}\pi\cdot 9\approx 5{,}89\,\mathrm{m}^2$. Tiền $=5{,}89\times 150\,000\approx 883\,000$ đồng, làm tròn đến trăm nghìn đồng là $900\,000$ đồng.`,
      answer: "a) 9,93 m; b) 900 000 đồng.",
      flag: "Cụm «trăm nghìn đồng» đọc được trên ảnh; nếu đề muốn làm tròn đến nghìn đồng thì tiền là 883 000 đồng.",
    },
    {
      id: "b18",
      heading: "Bài 18. Mảnh đất và dê",
      body: String.raw`Một khu đất chăn thả dê có dạng hình chữ nhật $ABCD$, được bao quanh bởi hàng rào, với $AB=40\,\mathrm{m}$, $AD=30\,\mathrm{m}$. Người ta dự định mỗi con dê được cột bằng một sợi dây. Một con ở $A$, một con ở $B$.`,
      figure: "/de-cuong/de-tha.svg",
      solution: "Hình chữ nhật 40 m × 30 m, dê cột tại A và B. Phần diện tích mỗi con ăn được là hình quạt hoặc nửa hình tròn tùy độ dài dây in trên đề.",
      answer: "Xem hình. Độ dài dây trên ảnh bị khuất một phần.",
      flag: "Độ dài dây và câu hỏi tính diện tích của Bài 18 bị khuất ở mép ảnh. Hình vẽ giữ đúng kích thước 40 m × 30 m và hai điểm cột A, B.",
    },
    {
      id: "b19",
      heading: "Bài 19. Viên gạch hình vuông",
      body: String.raw`Một viên gạch hình vuông có cạnh $30\,\mathrm{cm}$ được thiết kế hình bên dưới. Người ta vẽ một cung tròn có tâm là một đỉnh của viên gạch với bán kính bằng $30\,\mathrm{cm}$, sau đó vẽ thêm một cung tròn nữa có cùng bán kính, tâm là đỉnh đối diện. Em hãy tính diện tích phần gạch hạn bởi hai cung tròn đó.`,
      figure: "/de-cuong/vien-gach.svg",
      solution: String.raw`Hai hình quạt bán kính $30\,\mathrm{cm}$, góc ở tâm $90^\circ$ mỗi hình. Phần giao là hai quạt trừ hai tam giác vuông cân. Diện tích mỗi quạt $\dfrac{1}{4}\pi r^2$, diện tích phần giới hạn bởi hai cung bằng $2\cdot\dfrac{1}{4}\pi r^2- \dfrac{1}{2}r^2=\dfrac{r^2}{2}(\pi-2)$ với $r=30$. Kết quả $\dfrac{900}{2}(\pi-2)=450(\pi-2)\,\mathrm{cm}^2$.`,
      answer: String.raw`$450(\pi-2)\,\mathrm{cm}^2$.`,
      flag: "Ảnh có một tấm gạch thật; đã thay bằng hình vuông và hai cung tròn đúng mô tả chữ.",
    },
    {
      id: "b25",
      heading: "Bài 25. Ba bài toán thực tế",
      body: String.raw`1) Một công ty dệt may bán áo. Nếu bán mỗi chiếc với giá $330\,000$ đồng thì trung bình mỗi tháng bán được $13\,500$ chiếc. Cứ tăng giá thêm $20\,000$ đồng thì số chiếc bán ra mỗi tháng giảm $900$ chiếc. Chi phí sản xuất một chiếc áo là $190\,000$ đồng. Hỏi giá bán mỗi chiếc để lợi nhuận lớn nhất?
2) Một trung tâm giáo dục tổ chức khóa Stem. Có ít nhất $20$ và tối đa $60$ học sinh. Nếu đúng $20$ học sinh thì học phí mỗi em là $1\,200\,000$ đồng. Cứ thêm $1$ học sinh vượt mốc $20$ thì học phí mỗi em giảm $10\,000$ đồng. Hỏi cần bao nhiêu học sinh để doanh thu lớn nhất?
3) Một khách sạn có $100$ phòng. Nếu cho thuê $480\,000$ đồng một ngày thì kín phòng. Khi tăng giá thêm $x$ nghìn đồng ($x\ge 0$) thì số phòng cho thuê giảm $\dfrac{4x}{5}$ phần trăm. Hỏi giá thuê mỗi ngày để doanh thu cao nhất?`,
      solution: String.raw`1) Đặt số lần tăng giá là $t$. Giá $330+20t$ (nghìn đồng), số áo $13500-900t$, lợi nhuận một áo $140+20t$. $P(t)=(140+20t)(13500-900t)$ lớn nhất tại đỉnh parabol.
2) Đặt số học sinh thêm là $t$, $0\le t\le 40$. Doanh thu $R=(20+t)(1200-10t)$ nghìn đồng. Đỉnh tại $t=50$, ngoài miền, nên xét biên. Trên $[0;40]$ hàm tăng tới $t=40$, tức $60$ học sinh.
3) Số phòng còn $100\left(1-\dfrac{4x}{500}\right)=100-\dfrac{4x}{5}$. Doanh thu $(480+x)\left(100-\dfrac{4x}{5}\right)$.`,
      answer: "1) xem đỉnh parabol trong lời giải; 2) 60 học sinh; 3) giải phương trình đạo hàm trong lời giải.",
      flag: "Bài 25 có đúng ba ý: áo, khóa Stem, phòng khách sạn. Bài bãi tắm ở trang sau không thuộc ba ý này.",
    },
    {
      id: "bai-tam",
      heading: "Bài bãi tắm (sau Bài 25, trước chữ Hết)",
      body: String.raw`Ban quản lý một bãi tắm biển dùng $560\,\mathrm{m}$ dây phao bao quanh một khu vực hình chữ nhật. Bờ biển là một cạnh của hình chữ nhật, dây phao là ba cạnh còn lại. Người tắm chỉ được bơi cách bờ biển không quá $60\,\mathrm{m}$. Tính diện tích khu vực tắm an toàn lớn nhất.`,
      figure: "/de-cuong/bai-tam.svg",
      solution: String.raw`Gọi chiều rộng (vuông góc với bờ) là $y\le 60$, chiều dài dọc bờ là $x$. Dây phao: $x+2y=560$. Diện tích $S=y(560-2y)=560y-2y^2$, đồng biến trên $[0;60]$. Lớn nhất tại $y=60$, $x=440$, $S=26\,400\,\mathrm{m}^2$.`,
      answer: "26 400 m².",
      flag: "Ảnh không đánh số bài này. Nó đứng riêng sau Bài 25 và kết thúc bằng «Hết», không phải ý 1, 2 hay 3 của Bài 25.",
    },
  ],
};

export function getStudyGuides(): StudyGuide[] {
  return [toan9Hk1];
}

export function getStudyGuide(slug: string): StudyGuide | undefined {
  return getStudyGuides().find((guide) => guide.slug === slug);
}
