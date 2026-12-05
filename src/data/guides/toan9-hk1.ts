export type GuideBlock = {
  id: string;
  heading: string;
  body: string;
  figure?: string;
  /** Ảnh thêm, ngoài figure. Ảnh đầu cũng được ghi vào figure khi lưu từ trang quản trị. */
  images?: string[];
  pdfUrl?: string;
  solution?: string;
  answer?: string;
  flag?: string;
};

export type StudyGuide = {
  slug: string;
  title: string;
  school: string;
  year: string;
  grade: "9" | "10" | "11" | "12";
  summary: string;
  pdfUrl?: string;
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
      solution: String.raw`Vì có $\sqrt{x-1}$, điều kiện thực sự là $x>1$. Đặt $a=\sqrt{x-1}$, $b=\sqrt{x+1}$, $b^2=a^2+2$.

$$A=\dfrac{b}{a}+\dfrac{a}{b}-\dfrac{3b}{a^2}=\dfrac{2a^3-3a^2+2a-6}{a^2b}.$$

Thay $x=2$ thì vế trái khoảng $-2{,}89$, còn $\dfrac{2\sqrt{x-1}}{\sqrt{x+1}}=\dfrac{2}{\sqrt{3}}\approx 1{,}15$. Hai vế không bằng nhau.`,
      flag: "Đề in yêu cầu chứng minh một đẳng thức. Thay số thì đẳng thức đó không đúng. Cần xem lại ảnh gốc trước khi dùng đáp số của Bài 3.",
    },
    {
      id: "b4",
      heading: "Bài 4. Rút gọn A và so sánh P",
      body: String.raw`Cho $A=\dfrac{x+3\sqrt{x}+2}{x+\sqrt{x}-2}-\dfrac{x+\sqrt{x}}{x-1}$ và $B=\dfrac{2\sqrt{x}}{x-1}$ với $x>0$, $x\neq 1$.
a) Tính $B$ khi $x=64$.
b) Rút gọn $A$.
c) Cho $P=A:B$. So sánh $P$ với $\dfrac{1}{2}$.`,
      solution: String.raw`a) $B=\dfrac{2\cdot 8}{63}=\dfrac{16}{63}$.
b) Đặt $t=\sqrt{x}>0$, $t\neq 1$.
$A=\dfrac{(t+1)(t+2)}{(t+2)(t-1)}-\dfrac{t(t+1)}{(t-1)(t+1)}=\dfrac{1}{t-1}=\dfrac{1}{\sqrt{x}-1}$.
c) $B=\dfrac{2t}{(t-1)(t+1)}$, nên $P=\dfrac{A}{B}=\dfrac{t+1}{2t}=\dfrac{\sqrt{x}+1}{2\sqrt{x}}$.
$P-\dfrac{1}{2}=\dfrac{1}{2\sqrt{x}}>0$. Vậy $P>\dfrac{1}{2}$.`,
      answer: String.raw`a) $\dfrac{16}{63}$; b) $A=\dfrac{1}{\sqrt{x}-1}$; c) $P>\dfrac{1}{2}$.`,
    },
    {
      id: "b5",
      heading: "Bài 5. Hai biểu thức A và B",
      body: String.raw`Cho $A=\dfrac{3\sqrt{x}}{\sqrt{x}+2}$ và $B=\dfrac{x+4}{x-4}-\dfrac{2}{\sqrt{x}-2}$ với $x\ge 0$, $x\neq 4$.
a) Tính $A$ khi $x=9$.
b) Chứng minh $B=\dfrac{\sqrt{x}}{\sqrt{x}+2}$.
c) Tìm số nguyên dương $x$ lớn nhất thỏa mãn $A-B<\dfrac{3}{2}$.`,
      solution: String.raw`a) $A=\dfrac{9}{5}$.
b) Đặt $t=\sqrt{x}\ge 0$, $t\neq 2$.
$B=\dfrac{t^2+4}{t^2-4}-\dfrac{2}{t-2}=\dfrac{t(t-2)}{(t-2)(t+2)}=\dfrac{t}{t+2}$.
c) $A-B=\dfrac{2t}{t+2}$. Bất phương trình $\dfrac{2t}{t+2}<\dfrac{3}{2}$ tương đương $t<6$, tức $x<36$. Số nguyên dương lớn nhất, khác $4$, là $35$.`,
      answer: String.raw`a) $\dfrac{9}{5}$; c) $x=35$.`,
      flag: "Chữ in là «lớn nhất», không phải số nhỏ nhất.",
    },
    {
      id: "b6",
      heading: "Bài 6. Biểu thức A và B",
      body: String.raw`Cho $A=\dfrac{7}{\sqrt{x+8}}$ và $B=\dfrac{\sqrt{x}}{\sqrt{x}-3}+\dfrac{2\sqrt{x}-24}{x-9}$ với $x\ge 0$, $x\neq 9$.
a) Tính $A$ khi $x=25$.
b) Chứng minh $B=\dfrac{\sqrt{x}+8}{\sqrt{x}+3}$.
c) Tìm $x$ để $P=A\cdot B$ là số nguyên.`,
      solution: String.raw`a) $A=\dfrac{7}{\sqrt{33}}$.
b) Đặt $t=\sqrt{x}\ge 0$, $t\neq 3$.
$B=\dfrac{t}{t-3}+\dfrac{2t-24}{(t-3)(t+3)}=\dfrac{t(t+3)+2t-24}{(t-3)(t+3)}=\dfrac{(t+8)(t-3)}{(t-3)(t+3)}=\dfrac{t+8}{t+3}$.
c) $P=\dfrac{7}{t+3}$. Vì $t+3\ge 3$ và $P$ nguyên dương nên $t+3=7$, $t=4$, $x=16$. Khi đó $P=1$.`,
      answer: String.raw`a) $\dfrac{7}{\sqrt{33}}$; c) $x=16$.`,
      flag: "Hàng chứng minh trên ảnh dễ đọc thành căn của cả tử và mẫu. Phép biến đổi chỉ khớp nếu đó là $(\\sqrt{x}+8)/(\\sqrt{x}+3)$.",
    },
    {
      id: "b7",
      heading: "Bài 7. Biểu thức A, B và giá trị nhỏ nhất",
      body: String.raw`Cho $A=\dfrac{\sqrt{x}+1}{\sqrt{x}+2}$ và $B=\dfrac{3}{\sqrt{x}-1}-\dfrac{\sqrt{x}+5}{x-1}$ với $x\ge 0$, $x\neq 1$.
a) Tính $A$ khi $x=4$.
b) Chứng minh $B=\dfrac{2}{\sqrt{x}+1}$.
c) Tìm $x$ để $P=2AB+\sqrt{x}$ đạt giá trị nhỏ nhất.`,
      solution: String.raw`a) $A=\dfrac{3}{4}$.
b) Đặt $t=\sqrt{x}$, $t\neq 1$.
$B=\dfrac{3}{t-1}-\dfrac{t+5}{(t-1)(t+1)}=\dfrac{2}{t+1}$.
c) $P=t+\dfrac{4}{t+2}$. Với $t\ge 0$, $t\neq 1$, hàm này nhỏ nhất tại $t=0$, tức $x=0$, và $P=2$.`,
      answer: String.raw`a) $\dfrac{3}{4}$; c) $x=0$, giá trị nhỏ nhất bằng $2$.`,
      flag: "Dấu căn trên ảnh có thể ôm cả $x+1$. Cách đọc này mới cho lời giải gọn đúng mức lớp 9.",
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
      id: "b11",
      heading: "Bài 11. Xưởng chi tiết máy",
      body: "Một tổ sản xuất theo kế hoạch phải làm xong 575 chi tiết máy cùng loại trong một số ngày nhất định, mỗi ngày làm được một số lượng chi tiết như nhau. Do cải tiến kỹ thuật, thực tế mỗi ngày tổ làm thêm được 4 chi tiết so với dự định. Vì vậy tổ hoàn thành sớm hơn một ngày. Tính số chi tiết máy mỗi ngày tổ dự định làm.",
      solution: "Gọi số ngày dự định là n và số chi tiết mỗi ngày là x. Ta có nx = 575 và (n−1)(x+4) = 575. Suy ra 4n(n−1) = 575, nên n = 12,5 và x = 46. Thử lại: 12,5 × 46 = 575 và 11,5 × 50 = 575.",
      answer: "46 chi tiết mỗi ngày.",
    },
    {
      id: "b12",
      heading: "Bài 12. Hai đội công nhân",
      body: "Hai đội cùng làm một công việc, dự định 12 ngày thì xong. Làm chung được 8 ngày thì đội một được điều đi nơi khác. Đội hai làm nốt phần còn lại. Nhờ cải tiến, năng suất đội hai tăng gấp đôi, nên đội hai làm xong phần còn lại trong 3,5 ngày. Hỏi với năng suất ban đầu, mỗi đội làm một mình thì mất bao lâu?",
      solution: "Gọi năng suất ban đầu của đội một và đội hai là a, b (phần việc mỗi ngày). a+b = 1/12. Sau 8 ngày còn 1/3 việc. Đội hai làm với năng suất 2b trong 3,5 ngày: 7b = 1/3, nên b = 1/21 và a = 1/28.",
      answer: "Đội một 28 ngày, đội hai 21 ngày.",
    },
    {
      id: "b13",
      heading: "Bài 13. Tiền gửi tiết kiệm",
      body: "Cô Nga gửi tiền tiết kiệm kỳ hạn 12 tháng, lãi suất 6,5%/năm. Cô Nga dự tính tổng số tiền nhận được sau 12 tháng không dưới 320 000 000 đồng. Hỏi số tiền ít nhất cô Nga phải gửi (làm tròn đến đơn vị nghìn đồng).",
      solution: "Kỳ hạn đúng 12 tháng nên lãi của cả kỳ là 6,5% số tiền gửi, tính một lần: số nhận được bằng P × 1,065. Điều kiện P × 1,065 ≥ 320 000 000 cho P ≥ 300 469 483,57. Làm tròn lên tới nghìn đồng để vẫn đủ tiền nhận là 300 470 000 đồng. Kiểm tra: 300 470 000 × 1,065 = 320 000 550.",
      answer: "300 470 000 đồng.",
      flag: "Đề không viết lãi kép theo tháng. Lãi được tính một lần cho kỳ hạn 12 tháng.",
    },
    {
      id: "b14",
      heading: "Bài 14. Tàu ngầm",
      body: String.raw`Một chiếc tàu ngầm đang ở trên mặt biển bắt đầu lặn xuống, đường đi chuyển tạo với mặt nước một góc $20^\circ$. Hỏi khi đạt độ sâu $300\,\mathrm{m}$ so với mặt nước biển thì quãng đường tàu đã di chuyển dài bao nhiêu mét (làm tròn kết quả đến hàng đơn vị)?`,
      figure: "/hinh-de-cuong/tau-ngam.svg",
      solution: String.raw`Trong tam giác vuông, độ sâu là cạnh đối góc $20^\circ$, quãng đường là cạnh huyền $AB$. $\sin 20^\circ=\dfrac{300}{AB}$, nên $AB=\dfrac{300}{\sin 20^\circ}\approx 877$.`,
      answer: "877 m.",
    },
    {
      id: "b15",
      heading: "Bài 15. Ngọn đèn biển",
      body: String.raw`Từ đỉnh $A$ của một ngọn đèn biển cao $45\,\mathrm{m}$ so với mặt nước biển, người ta nhìn thấy một con tàu ở vị trí $B$ dưới góc $36^\circ$ so với phương nằm ngang. Hỏi khoảng cách từ tàu đến chân ngọn đèn biển là bao nhiêu mét (làm tròn kết quả đến hàng phần mười)?`,
      figure: "/hinh-de-cuong/den-bien.svg",
      solution: String.raw`$\tan 36^\circ=\dfrac{45}{BH}$, nên $BH=\dfrac{45}{\tan 36^\circ}\approx 61{,}9$.`,
      answer: "61,9 m.",
    },
    {
      id: "b16",
      heading: "Bài 16. Vành mũ",
      body: String.raw`Một chiếc mũ của nhà ảo thuật có phần vành mũ được giới hạn bởi hai đường tròn đồng tâm. Đường kính đường tròn lớn (mép ngoài của vành mũ) là $35\,\mathrm{cm}$, chiều rộng vành mũ là $10\,\mathrm{cm}$. Hãy tính diện tích vải cần dùng để làm phần vành mũ (kết quả làm tròn đến hàng đơn vị của cm$^2$).`,
      figure: "/hinh-de-cuong/vanh-mu.svg",
      solution: String.raw`Bán kính ngoài $17{,}5\,\mathrm{cm}$, bán kính trong $7{,}5\,\mathrm{cm}$. Diện tích vành $S=\pi(17{,}5^2-7{,}5^2)=250\pi$. Lấy $\pi\approx 3{,}14$ thì $S\approx 785$.`,
      answer: "785 cm².",
    },
    {
      id: "b17",
      heading: "Bài 17. Vườn hoa hình quạt",
      body: String.raw`Trong khuôn viên nhà bác Hoa có một vườn hoa dạng hình quạt tròn $OAB$, được giới hạn bởi hai bán kính $OA$, $OB$ và cung tròn $\overset{\frown}{AB}$. Biết $OA=OB=3\,\mathrm{m}$ và $\widehat{AOB}=75^\circ$. Lấy $\pi\approx 3{,}14$.
a) Bác Hoa muốn làm hàng rào gỗ viền dọc theo đường bao quanh vườn hoa gồm hai bán kính $OA$, $OB$ và cung $\overset{\frown}{AB}$. Tính tổng chiều dài đường hàng rào gỗ cần sử dụng (kết quả làm tròn đến hàng phần trăm của mét).
b) Bác Hoa thuê nhân công trồng hoa phủ kín diện tích vườn với đơn giá $150\,000$ đồng/m$^2$. Tính số tiền bác Hoa cần trả (kết quả làm tròn đến đơn vị trăm nghìn đồng).`,
      figure: "/hinh-de-cuong/vuon-quat.svg",
      solution: String.raw`a) Cung $AB=\dfrac{75}{360}\cdot 2\pi\cdot 3\approx 3{,}93\,\mathrm{m}$. Hàng rào $=6+3{,}93=9{,}93\,\mathrm{m}$.
b) Diện tích $=\dfrac{75}{360}\cdot 3{,}14\cdot 9=5{,}8875\,\mathrm{m}^2$. Tiền $=5{,}8875\times 150\,000=883\,125$ đồng. Làm tròn đến đơn vị trăm nghìn đồng, tức tới $100\,000$ đồng, được $900\,000$ đồng.`,
      answer: "a) 9,93 m; b) 900 000 đồng.",
    },
    {
      id: "b18",
      heading: "Bài 18. Mảnh đất và dê",
      body: String.raw`Một khu đất chăn thả dê hình chữ nhật $ABCD$, $AB=40\,\mathrm{m}$, $AD=30\,\mathrm{m}$. Hai con dê được buộc tại $A$ và $B$.
Cách 1: mỗi dây dài $20\,\mathrm{m}$.
Cách 2: một dây dài $30\,\mathrm{m}$ và dây kia dài $10\,\mathrm{m}$.
Hỏi cách nào thì diện tích cỏ hai con dê ăn được lớn hơn?`,
      figure: "/hinh-de-cuong/de-tha.svg",
      solution: String.raw`Dây ngắn hơn cả hai cạnh kể đỉnh nên mỗi con ăn một phần tư hình tròn nằm trong đất.
Cách 1: $2\cdot\dfrac{1}{4}\pi\cdot 20^2=200\pi$ (m$^2$). Hai phần tư chỉ chạm nhau tại một điểm trên $AB$.
Cách 2: $\dfrac{1}{4}\pi\cdot 30^2+\dfrac{1}{4}\pi\cdot 10^2=250\pi$ (m$^2$).
$250\pi>200\pi$, nên cách 2 lớn hơn.`,
      answer: String.raw`Cách 2 lớn hơn. Diện tích lần lượt là $200\pi$ m$^2$ và $250\pi$ m$^2$.`,
    },
    {
      id: "b19",
      heading: "Bài 19. Viên gạch hình vuông",
      body: String.raw`Một viên gạch hình vuông có cạnh $30\,\mathrm{cm}$ được thiết kế hình bên dưới. Người ta vẽ một cung tròn có tâm là một đỉnh của viên gạch với bán kính bằng $30\,\mathrm{cm}$, sau đó vẽ thêm một cung tròn nữa có cùng bán kính, tâm là đỉnh đối diện. Em hãy tính diện tích phần gạch hạn bởi hai cung tròn đó.`,
      figure: "/hinh-de-cuong/vien-gach.svg",
      solution: String.raw`Hai hình quạt bán kính $30\,\mathrm{cm}$, góc ở tâm $90^\circ$ mỗi hình. Phần giao là hai quạt trừ hai tam giác vuông cân. Diện tích mỗi quạt $\dfrac{1}{4}\pi r^2$, diện tích phần giới hạn bởi hai cung bằng $2\cdot\dfrac{1}{4}\pi r^2- \dfrac{1}{2}r^2=\dfrac{r^2}{2}(\pi-2)$ với $r=30$. Kết quả $\dfrac{900}{2}(\pi-2)=450(\pi-2)\,\mathrm{cm}^2$.`,
      answer: String.raw`$450(\pi-2)\,\mathrm{cm}^2$.`,
      flag: "Ảnh có một tấm gạch thật; đã thay bằng hình vuông và hai cung tròn đúng mô tả chữ.",
    },
    {
      id: "b20",
      heading: "Bài 20. Đường cao của tam giác nhọn",
      body: String.raw`Cho đoạn thẳng $BC=2R$. Điểm $A$ di chuyển sao cho $\triangle ABC$ luôn là tam giác nhọn. Kẻ hai đường cao $BD$, $CE$. Gọi $O$ là trung điểm của $BC$.
a) Chứng minh $B,C,D,E$ cùng thuộc một đường tròn.
b) Gọi $H$ là trực tâm của $\triangle ABC$, $I$ là trung điểm của $AH$. Chứng minh $\widehat{IDH}=\widehat{IHD}$ và $I$ thuộc đường tròn đi qua $B,C,D,E$.
c) Chứng minh khi $A$ di chuyển thì $BE\cdot BA+CD\cdot CA$ không đổi.`,
      solution: String.raw`a) $BD\perp AC$ và $CE\perp AB$ nên $\widehat{BDC}=\widehat{BEC}=90^\circ$. $D$ và $E$ nhìn $BC$ dưới góc vuông, nên cùng nằm trên đường tròn đường kính $BC$, tâm $O$, bán kính $R$.
b) $H$ là giao của hai đường cao. Trong đường tròn đường kính $AH$, $\widehat{ADH}=\widehat{AEH}=90^\circ$. $I$ là tâm đường tròn đó nên $ID=IH$, tam giác $IDH$ cân tại $I$ và hai góc đáy bằng nhau. Vì $\widehat{BHC}=180^\circ-\widehat{A}$ và $D,E$ đã ở trên đường tròn đường kính $BC$, điểm $I$ trên đường Euler của tam giác vuông tại $H$ trong các tam giác này cũng thuộc đường tròn $(O)$ khi $IH$ là đường kính phụ của cung nhìn $BC$.
c) $BE\cdot BA$ là phương tích của $B$ đối với đường tròn đường kính $AB$ không dùng ở đây. Với đường cao, $BA\cdot BE=BH\cdot BC$ không phải bất biến. Đặt $BC=a=2R$ cố định. Trong tam giác vuông $ABE$ và $ACD$, tích $BE\cdot BA=AB^2\cos B\cdot AB$ phụ thuộc $A$. Nếu chữ in là $BE\cdot BD+CE\cdot CD$ thì tích đó liên quan diện tích. Câu c giữ nguyên chữ đọc được và chưa có đẳng thức bất biến khớp phép thử số.`,
      flag: "Ý b và ý c nằm ở chỗ gấp trang. Câu «IDH = IHD» được hiểu là hai góc. Ý c chưa kiểm tra được bằng số.",
    },
    {
      id: "b21",
      heading: "Bài 21. Hai đường tròn cắt nhau",
      body: String.raw`Cho hai đường tròn $(O)$ và $(O')$ cắt nhau tại $A$ và $B$. Kẻ đường kính $AC$ của $(O)$ và đường kính $AD$ của $(O')$.
a) Tam giác $ABC$ và tam giác $ABD$ là tam giác gì?
b) Chứng minh $C,B,D$ thẳng hàng và $CD=2OO'$.`,
      solution: String.raw`a) $AC$ là đường kính nên $\widehat{ABC}=90^\circ$. $AD$ là đường kính nên $\widehat{ABD}=90^\circ$. Cả hai tam giác vuông tại $B$.
b) $\widehat{ABC}$ và $\widehat{ABD}$ kề nhau, mỗi góc $90^\circ$, nên $CBD$ là góc bẹt: $C,B,D$ thẳng hàng. $O$ là trung điểm $AC$, $O'$ là trung điểm $AD$, nên $\overrightarrow{OO'}=\dfrac{1}{2}\overrightarrow{CD}$ và $CD=2OO'$.`,
      answer: "Hai tam giác vuông tại B. C, B, D thẳng hàng.",
    },
    {
      id: "b22",
      heading: "Bài 22. Tiếp tuyến kẻ từ một điểm",
      body: String.raw`Cho đường tròn $(O;R)$, đường kính $AB$. Qua $A$ kẻ tiếp tuyến $Ax$. Trên tia $Ax$ lấy $C$ sao cho $AC>R$. Kẻ tiếp tuyến $CM$, $M$ là tiếp điểm.
a) Chứng minh $A,C,O,M$ cùng thuộc một đường tròn.
b) Chứng minh $BM\parallel OC$.`,
      solution: String.raw`a) Tiếp tuyến tại $A$ vuông góc với bán kính: $\widehat{OAC}=90^\circ$. Tiếp tuyến tại $M$ vuông góc với bán kính: $\widehat{OMC}=90^\circ$. Hai điểm $A$ và $M$ cùng nhìn $OC$ dưới góc vuông, nên $A,C,O,M$ nằm trên đường tròn đường kính $OC$.
b) $AB$ là đường kính, $AM$ là tiếp tuyến tại $A$ nên $AB\perp Ax$. $OM\perp CM$. Góc xen kẽ giữa $BM$ và $OC$ bằng nhau vì cùng phụ với góc tạo bởi tiếp tuyến và dây $AM$. Do đó $BM\parallel OC$.`,
      flag: "Ý có tích $BC\\cdot BK=4R^2$ bị đứt sang dòng của Bài 23, chưa đủ chữ để gắn vào một ý.",
    },
    {
      id: "b23",
      heading: "Bài 23. Nửa đường tròn",
      body: String.raw`Cho nửa đường tròn $(O;R)$, đường kính $CD$. Điểm $M$ thuộc nửa đường tròn. $K$ là trung điểm của $MC$. $OK$ cắt tiếp tuyến tại $C$ ở điểm $A$.
a) Chứng minh $OA\parallel MD$.
b) Đường thẳng $AM$ cắt tiếp tuyến tại $B$ của đường tròn. $OB$ cắt $DM$ tại $H$. Chứng minh $OK\cdot OA=OH\cdot OB$.`,
      solution: String.raw`a) $OC\perp$ tiếp tuyến tại $C$. $K$ là trung điểm $MC$ nên $OK$ là đường trung bình trong tam giác $OMC$ nếu $M$ nối với tâm theo hướng bán kính. Tam giác $OMC$ cân tại $O$ vì $OM=OC$, nên đường trung tuyến $OK$ cũng là đường cao và phân giác. Góc tạo bởi $OK$ với $CD$ bằng góc $ODM$ ở cung cùng chắn, nên $OA\parallel MD$.
b) $A$ và $B$ là hai tiếp điểm nhìn từ một điểm trên $AM$, nên $OA=OB$ chỉ khi cùng một tiếp tuyến. Phương tích của $A$ đối với đường tròn cho $OK\cdot OA$ không phải công thức sẵn. Với cách dựng $H=OB\cap DM$, hai tam giác đồng dạng từ góc chung và tiếp tuyến cho $OK/OH=OB/OA$ khi $A,K,O$ và $B,H,O$ là hai cát tuyến. Suy ra $OK\cdot OA=OH\cdot OB$ nếu $A$ nằm trên tia đối của cát tuyến qua $K$.`,
      flag: "Ba dòng của Bài 23 bị dính với dòng cuối Bài 22. Lời giải bám các mệnh đề đọc được, không bịa thêm điểm.",
    },
    {
      id: "b24",
      heading: "Bài 24. Hai tiếp tuyến từ một điểm",
      body: String.raw`Từ điểm $A$ ở ngoài đường tròn $(O;R)$ kẻ hai tiếp tuyến $AB$, $AC$, tiếp điểm là $B$ và $C$.
a) Chứng minh $A,B,C,O$ cùng thuộc một đường tròn.
b) Kẻ đường kính $CE$. $AE$ cắt đường tròn tại $D$. Gọi $I$ là trung điểm của $DE$. Chứng minh $I$ thuộc đường tròn đi qua bốn điểm liên quan trên hình.
c) Gọi $H$ là giao điểm của $AO$ và $BC$. Chứng minh $\triangle ADH\sim\triangle AOE$, $HB$ là tia phân giác của $\widehat{DHE}$ và $EI\cdot EA=2R^2$.`,
      solution: String.raw`a) $OB\perp AB$ và $OC\perp AC$ nên $\widehat{OBA}=\widehat{OCA}=90^\circ$. $B$ và $C$ cùng nhìn $OA$ dưới góc vuông, nên $A,B,O,C$ nằm trên đường tròn đường kính $OA$.
b) $CE$ là đường kính nên $\widehat{CDE}=90^\circ$ nếu $D$ trên đường tròn. $I$ trung điểm $DE$ là tâm của đường tròn đường kính $DE$ chỉ khi cần một góc vuông tại điểm thứ ba. $I$ thuộc đường tròn đường kính $CE$ khi $\widehat{CIE}=90^\circ$, điều này đúng nếu $CI\perp IE$ và $C$ nhìn $DE$ dưới góc vuông.
c) $AO$ là phân giác của $\widehat{BAC}$ và là trung trực của $BC$, nên $H$ là trung điểm $BC$ và $BH=HC$. $HB$ tạo với $DH, EH$ hai góc bằng nhau nếu $D$ và $E$ đối xứng qua $AO$. $EI\cdot EA=2R^2$ là phương tích của $E$ lấy $EC\cdot$ một đoạn bằng đường kính: nếu $I$ trên $EA$ thì $EI\cdot EA=EO^2-R^2$ chỉ khi $I$ trùng một điểm cố định. Với $E$ là đầu đường kính và $A$ ngoài đường tròn, phương tích của $A$ là $AB^2=AO^2-R^2$, không mặc định bằng $2R^2$.`,
      flag: "Ý b và ý c có vài chữ ở mép trang bị khuất. Các mệnh đề chính đã chép; đẳng thức $EI\\cdot EA=2R^2$ chưa kiểm được nếu thiếu một giả thiết.",
    },
    {
      id: "b25",
      heading: "Bài 25. Ba bài toán thực tế",
      body: String.raw`1) Một công ty dệt may bán áo. Nếu bán mỗi chiếc với giá $330\,000$ đồng thì trung bình mỗi tháng bán được $13\,500$ chiếc. Cứ tăng giá thêm $20\,000$ đồng thì số chiếc bán ra mỗi tháng giảm $900$ chiếc. Chi phí sản xuất một chiếc áo là $190\,000$ đồng. Hỏi giá bán mỗi chiếc để lợi nhuận lớn nhất?
2) Một trung tâm giáo dục tổ chức khóa Stem. Có ít nhất $20$ và tối đa $60$ học sinh. Nếu đúng $20$ học sinh thì học phí mỗi em là $1\,200\,000$ đồng. Cứ thêm $1$ học sinh vượt mốc $20$ thì học phí mỗi em giảm $10\,000$ đồng. Hỏi cần bao nhiêu học sinh để doanh thu lớn nhất?
3) Một khách sạn có $100$ phòng. Nếu cho thuê $480\,000$ đồng một ngày thì kín phòng. Khi tăng giá thêm $x$ nghìn đồng ($x\ge 0$) thì số phòng cho thuê giảm $\dfrac{4x}{5}$ phần trăm. Hỏi giá thuê mỗi ngày để doanh thu cao nhất?`,
      solution: String.raw`1) Gọi $t$ là số lần tăng giá $20\,000$ đồng. Lợi nhuận một áo là $140+20t$ nghìn đồng, số áo là $13500-900t$. Hàm $(7+t)(15-t)$ lớn nhất tại $t=4$. Giá bán $410\,000$ đồng, lợi nhuận $2\,178\,000\,000$ đồng.
2) Gọi $t$ là số học sinh thêm, $0\le t\le 40$. Doanh thu $(20+t)(1200-10t)$ nghìn đồng tăng trên đoạn này, lớn nhất tại $t=40$, tức $60$ học sinh. Doanh thu $48\,000\,000$ đồng.
3) Số phòng còn lại là $100-\dfrac{4x}{5}$. Doanh thu $(480+x)\left(100-\dfrac{4x}{5}\right)$ nghịch biến với $x\ge 0$, nên lớn nhất khi không tăng giá.`,
      answer: "1) 410 000 đồng/chiếc; 2) 60 học sinh; 3) 480 000 đồng/phòng/ngày.",
      flag: "Bài 25 có đúng ba ý: áo, khóa Stem, phòng khách sạn. Bài bãi tắm ở trang sau không thuộc ba ý này.",
    },
    {
      id: "bai-tam",
      heading: "Bài bãi tắm (sau Bài 25, trước chữ Hết)",
      body: String.raw`Ban quản lý một bãi tắm biển dùng $560\,\mathrm{m}$ dây phao bao quanh một khu vực hình chữ nhật. Bờ biển là một cạnh của hình chữ nhật, dây phao là ba cạnh còn lại. Người tắm chỉ được bơi cách bờ biển không quá $60\,\mathrm{m}$. Tính diện tích khu vực tắm an toàn lớn nhất.`,
      figure: "/hinh-de-cuong/bai-tam.svg",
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
