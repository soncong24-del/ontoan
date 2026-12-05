import { quiz, tex } from "@/data/exams/make";
import type { ChoiceId, McqQuestion, NumericQuestion, Question, Quiz, TrueFalseQuestion } from "@/types";

function mcq(
  id: string,
  prompt: string,
  correct: ChoiceId,
  texts: [string, string, string, string],
  solution: string,
  imageUrl?: string,
): McqQuestion {
  const ids: ChoiceId[] = ["A", "B", "C", "D"];
  return {
    id,
    type: "mcq",
    prompt,
    solution,
    imageUrl,
    choices: ids.map((choiceId, index) => ({ id: choiceId, text: texts[index] })),
    correctChoiceId: correct,
  };
}

function num(
  id: string,
  prompt: string,
  correctValue: number,
  solution: string,
  imageUrl?: string,
  tolerance?: number,
): NumericQuestion {
  return { id, type: "numeric", prompt, correctValue, solution, imageUrl, tolerance };
}

function tf(
  id: string,
  prompt: string,
  statements: [string, string, string, string],
  correct: [boolean, boolean, boolean, boolean],
  solution: string,
  imageUrl?: string,
): TrueFalseQuestion {
  const ids = ["a", "b", "c", "d"] as const;
  return {
    id,
    type: "true-false",
    prompt,
    solution,
    imageUrl,
    statements: ids.map((statementId, index) => ({
      id: statementId,
      text: statements[index],
      correct: correct[index],
    })),
  };
}

const questions: Question[] = [
  mcq(
    "q1",
    tex`Phần I · Câu 1. Cho hàm số $y=f(x)$ xác định với mọi $x\in\mathbb{R}$ và có bảng xét dấu $f'(x)$ như hình vẽ. Hàm số $y=f(x)$ nghịch biến trên khoảng nào trong các khoảng sau?`,
    "D",
    [tex`$(-5;+\infty).$`, tex`$(-5;-1).$`, tex`$(-\infty;-1).$`, tex`$(-1;+\infty).$`],
    tex`$f'(x)<0$ trên $(-\infty;-5)$ và $(-1;+\infty)$. Trong bốn khoảng đã cho, chỉ $(-1;+\infty)$ nằm trọn trong miền $f'<0$. Trên $(-5;-1)$ thì $f'>0$, hàm đồng biến.`,
    "/de-1218/bang-dau-cau-1.svg",
  ),
  mcq(
    "q2",
    tex`Phần I · Câu 2. Cho tứ diện $ABCD$. Khẳng định nào sau đây đúng?`,
    "C",
    [
      tex`$\overrightarrow{AB}-\overrightarrow{AD}=\overrightarrow{CD}+\overrightarrow{BC}.$`,
      tex`$\overrightarrow{BC}+\overrightarrow{AB}=\overrightarrow{DA}-\overrightarrow{DC}.$`,
      tex`$\overrightarrow{AD}-\overrightarrow{AC}=\overrightarrow{BD}-\overrightarrow{BC}.$`,
      tex`$\overrightarrow{AC}-\overrightarrow{AD}=\overrightarrow{BD}-\overrightarrow{BC}.$`,
    ],
    tex`Chọn $A$ làm gốc. Khi đó $\overrightarrow{AD}-\overrightarrow{AC}=\overrightarrow{CD}$ và $\overrightarrow{BD}-\overrightarrow{BC}=\overrightarrow{CD}$. Hai vế bằng nhau. Các phương án kia cho hai vectơ đối nhau.`,
  ),
  mcq(
    "q3",
    tex`Phần I · Câu 3. Đồ thị hàm số $y=\dfrac{2x-3}{x-5}$ có đường tiệm cận ngang là`,
    "B",
    [tex`$y=\dfrac{3}{5}.$`, tex`$y=2.$`, tex`$x=2.$`, tex`$y=5.$`],
    tex`$y=2+\dfrac{7}{x-5}$. Khi $x\to\pm\infty$, $y\to 2$. Tiệm cận ngang là $y=2$. Đường $x=5$ là tiệm cận đứng, không nằm trong các phương án.`,
  ),
  mcq(
    "q4",
    tex`Phần I · Câu 4. Trong không gian với hệ tọa độ $Oxyz$, cho tam giác $PMN$ với $P(4;3;4)$, $M(-2;-1;-1)$, $N(1;4;-12)$. Tọa độ trọng tâm của tam giác $PMN$ là`,
    "D",
    [tex`$(-1;-2;3).$`, tex`$(1;2;3).$`, tex`$(3;6;-9).$`, tex`$(1;2;-3).$`],
    tex`$G=\left(\dfrac{4-2+1}{3};\dfrac{3-1+4}{3};\dfrac{4-1-12}{3}\right)=(1;2;-3).$`,
  ),
  mcq(
    "q5",
    tex`Phần I · Câu 5. Đồ thị như hình vẽ dưới đây là của hàm số nào?`,
    "A",
    [
      tex`$y=-x^3+3x^2-4.$`,
      tex`$y=-x^3-3x^2-4.$`,
      tex`$y=-x^3+3x^2+4.$`,
      tex`$y=x^3+3x^2-4.$`,
    ],
    tex`Đồ thị đi từ $+\infty$ khi $x\to-\infty$, cực tiểu tại $(0;-4)$, cực đại tại $(2;0)$ rồi xuống $-\infty$. Hàm $y=-x^3+3x^2-4$ có $y'=-3x^2+6x$, đúng hai điểm đó và $y(0)=-4$, $y(2)=0$.`,
    "/de-1218/do-thi-cau-5.svg",
  ),
  mcq(
    "q6",
    tex`Phần I · Câu 6. Cho hàm số bậc ba $y=f(x)$ có đồ thị là đường cong trong hình dưới đây. Hàm số đã cho có điểm cực đại là`,
    "A",
    [tex`$x=0.$`, tex`$x=1.$`, tex`$x=-1.$`, tex`$x=3.$`],
    tex`Đường cong đi lên phía bên phải, đỉnh cục bộ cao hơn nằm trên trục tung ($x=0$, $y=2$), đáy cục bộ ở khoảng $x=2$, $y=-2$. Điểm cực đại có hoành độ $x=0$.`,
    "/de-1218/do-thi-cau-6.svg",
  ),
  mcq(
    "q7",
    tex`Phần I · Câu 7. Trong không gian với hệ tọa độ $Oxyz$, cho hai điểm $M(-8;2;3)$ và $Q(-3;1;6)$. Tìm tọa độ vectơ $\overrightarrow{MQ}.$`,
    "D",
    [tex`$(-11;3;9).$`, tex`$(-5;1;-3).$`, tex`$(24;2;18).$`, tex`$(5;-1;3).$`],
    tex`$\overrightarrow{MQ}=(-3-(-8);\ 1-2;\ 6-3)=(5;-1;3).$`,
  ),
  mcq(
    "q8",
    tex`Phần I · Câu 8. Đồ thị hàm số $y=\dfrac{x+3}{5x+2}$ nhận điểm nào làm tâm đối xứng trong các điểm sau?`,
    "D",
    [
      tex`$\left(-\dfrac{2}{5};-\dfrac{1}{5}\right).$`,
      tex`$\left(\dfrac{2}{5};-\dfrac{1}{5}\right).$`,
      tex`$\left(\dfrac{2}{5};\dfrac{1}{5}\right).$`,
      tex`$\left(-\dfrac{2}{5};\dfrac{1}{5}\right).$`,
    ],
    tex`Tiệm cận đứng $x=-\dfrac{2}{5}$, tiệm cận ngang $y=\dfrac{1}{5}$. Tâm đối xứng là giao điểm hai tiệm cận $\left(-\dfrac{2}{5};\dfrac{1}{5}\right).$`,
  ),
  mcq(
    "q9",
    tex`Phần I · Câu 9. Cho hàm số $y=f(x)$ có bảng biến thiên như hình. Trên khoảng $(0;+\infty)$, giá trị lớn nhất của hàm số đã cho bằng`,
    "D",
    [tex`$-1.$`, tex`$-2.$`, tex`$2.$`, tex`$3.$`],
    tex`Trên $(0;2)$ hàm tăng từ giá trị tại $0$ lên cực đại $3$ tại $x=2$, rồi giảm về $-\infty$. Giá trị lớn nhất trên $(0;+\infty)$ là $3$.`,
    "/de-1218/bang-bien-thien-cau-9.svg",
  ),
  mcq(
    "q10",
    tex`Phần I · Câu 10. Tiệm cận xiên của đồ thị hàm số $y=\dfrac{4x^2-3x-12}{x+1}$ là`,
    "B",
    [tex`$y=4x-9.$`, tex`$y=4x-7.$`, tex`$y=6x-5.$`, tex`$y=x+1.$`],
    tex`Chia đa thức: $4x^2-3x-12=(x+1)(4x-7)-5$, nên $y=4x-7-\dfrac{5}{x+1}$. Tiệm cận xiên là $y=4x-7$.`,
  ),
  mcq(
    "q11",
    tex`Phần I · Câu 11. Trong không gian với hệ tọa độ $Oxyz$, cho hai vectơ $\vec{u}=(1;9;-10)$ và $\vec{v}=(7;-2;6)$. Tích vô hướng $\vec{u}\cdot\vec{v}$ bằng`,
    "B",
    [tex`$\vec{u}\cdot\vec{v}=-18.$`, tex`$\vec{u}\cdot\vec{v}=-71.$`, tex`$\vec{u}\cdot\vec{v}=0.$`, tex`$\vec{u}\cdot\vec{v}=-65.$`],
    tex`$\vec{u}\cdot\vec{v}=1\cdot 7+9\cdot(-2)+(-10)\cdot 6=7-18-60=-71.$`,
  ),
  mcq(
    "q12",
    tex`Phần I · Câu 12. Gọi $m$ là giá trị nhỏ nhất của hàm số $y=x^3-2x^2+x-1$ trên đoạn $[0;2]$. Tìm $m.$`,
    "D",
    [tex`$m=2.$`, tex`$m=1.$`, tex`$m=-\dfrac{23}{27}.$`, tex`$m=-1.$`],
    tex`$y'=3x^2-4x+1=(3x-1)(x-1)$. Trên $[0;2]$ so sánh $y(0)=-1$, $y(1)=-1$, $y\left(\dfrac{1}{3}\right)=-\dfrac{23}{27}$, $y(2)=1$. Giá trị nhỏ nhất là $-1$.`,
  ),
  tf(
    "q13",
    tex`Phần II · Câu 1. Cho hàm số $y=f(x)=\dfrac{3x^2+2x-5}{x+1}.$`,
    [
      tex`Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là $x=-1.$`,
      tex`Phương trình $f(x)=1$ có ba nghiệm phân biệt.`,
      tex`Tâm đối xứng của đồ thị hàm số đã cho nằm trên đường thẳng $x-2y+3=0.$`,
      tex`Phương trình đường tiệm cận xiên của đồ thị hàm số đã cho là $y=3x-1.$`,
    ],
    [true, false, false, true],
    tex`Chia đa thức được $y=3x-1-\dfrac{4}{x+1}$.

a) Mẫu bằng $0$ tại $x=-1$ và tử bằng $-4\neq 0$. Đúng.

b) $f(x)=1$ đưa về $3x^2+x-6=0$, có hai nghiệm. Sai.

c) Tâm đối xứng là $(-1;-4)$. Thay vào $x-2y+3$ được $10\neq 0$. Sai.

d) Tiệm cận xiên đúng là $y=3x-1$. Đúng.`,
  ),
  tf(
    "q14",
    tex`Phần II · Câu 2. Cho bảng số liệu ghép nhóm về cân nặng (kg) của $106$ người như hình dưới đây.`,
    [
      tex`Khoảng tứ phân vị của mẫu số liệu trên $\Delta_Q\approx 36{,}86$ (kết quả làm tròn đến hàng phần trăm).`,
      tex`Mẫu số liệu trên có khoảng biến thiên $R=61.$`,
      tex`Độ lệch chuẩn của mẫu số liệu trên xấp xỉ $18{,}92$ (kết quả làm tròn đến hàng phần trăm).`,
      tex`Phương sai của mẫu số liệu trên xấp xỉ $357{,}61$ (kết quả làm tròn đến hàng phần trăm).`,
    ],
    [false, false, false, true],
    tex`Giá trị đại diện $47,57,67,77,87,97$, tần số $18,17,20,1,21,29$, $n=106$.

$Q_1=57$, $Q_3\approx 92{,}86$, nên $\Delta_Q\approx 35{,}86$, không phải $36{,}86$.

$R=102-42=60$, không phải $61$.

Phương sai $\approx 357{,}609$, làm tròn $357{,}61$. Độ lệch chuẩn $\approx 18{,}91$, không phải $18{,}92$.`,
    "/de-1218/bang-tan-so.svg",
  ),
  tf(
    "q15",
    tex`Phần II · Câu 3. Cho hàm số $y=f(x)=2x^3-3x^2+2$ có đồ thị $(C).$`,
    [
      tex`Hàm số đã cho có một điểm cực trị.`,
      tex`Đường thẳng đi qua hai điểm cực trị của đồ thị $(C)$ có phương trình $y=3x-1.$`,
      tex`Hàm số đã cho đồng biến trên khoảng $(0;1).$`,
      tex`Giá trị lớn nhất của hàm số trên đoạn $[-1;1]$ bằng $2.$`,
    ],
    [false, false, false, true],
    tex`$y'=6x(x-1)$. Có hai điểm cực trị $x=0$ và $x=1$, nên ý a sai.

$y(0)=2$, $y(1)=1$. Đường qua hai điểm là $y=-x+2$, không phải $y=3x-1$.

Trên $(0;1)$ thì $y'\le 0$, hàm nghịch biến.

Trên $[-1;1]$: $y(-1)=-3$, $y(0)=2$, $y(1)=1$. Giá trị lớn nhất là $2$.`,
  ),
  tf(
    "q16",
    tex`Phần II · Câu 4. Trong không gian $Oxyz$, cho ba điểm $M(7;-2;2)$, $A(13;-8;-2)$, $P(7;-4;0).$`,
    [
      tex`Điểm $D(a;b;c)$ thuộc đoạn $PA$ thỏa mãn $DP=2DA$. Khi đó $a+b+c=5.$`,
      tex`$\overrightarrow{AP}=(-6;4;2).$`,
      tex`Độ dài vectơ $\overrightarrow{PM}$ bằng $\sqrt{10}.$`,
      tex`Góc giữa hai vectơ $\overrightarrow{PA}$ và $\overrightarrow{MP}$ bằng $124{,}5^\circ$ (kết quả làm tròn đến hàng phần mười).`,
    ],
    [false, true, false, false],
    tex`a) $D$ chia $PA$ theo $PD:DA=2:1$, nên $D=\dfrac{P+2A}{3}=\left(11;-\dfrac{20}{3};-\dfrac{4}{3}\right)$. Tổng bằng $3$, không phải $5$.

b) $\overrightarrow{AP}=P-A=(-6;4;2)$. Đúng.

c) $\overrightarrow{PM}=(0;2;2)$, độ dài $\sqrt{8}=2\sqrt{2}\neq\sqrt{10}$.

d) $\overrightarrow{PA}\cdot\overrightarrow{MP}>0$, góc khoảng $55{,}5^\circ$. Góc $124{,}5^\circ$ là góc giữa $\overrightarrow{PA}$ và $\overrightarrow{PM}$, không phải $\overrightarrow{MP}$.`,
  ),
  num(
    "q17",
    tex`Phần III · Câu 1. Cho hàm số $y=f(x)=\dfrac{x^2-3x+3}{x-2}$ đạt cực tiểu tại điểm $x=x_1$ và đạt cực đại tại điểm $x=x_2$. Tính $P=2x_1-x_2.$`,
    5,
    tex`$y=x-1+\dfrac{1}{x-2}$, $y'=\dfrac{(x-1)(x-3)}{(x-2)^2}$. Cực đại tại $x=1$, cực tiểu tại $x=3$. Vậy $x_1=3$, $x_2=1$, $P=6-1=5$.`,
  ),
  num(
    "q18",
    tex`Phần III · Câu 2. Một sân bóng chuyền hình chữ nhật có chiều dài $18\,\mathrm{m}$ và chiều rộng $9\,\mathrm{m}$. Lưới được căng vuông góc với mặt sân dọc theo đường giữa sân, chia sân thành hai nửa bằng nhau; mép trên của lưới cao $2{,}4\,\mathrm{m}$ so với mặt sân. Chọn hệ trục tọa độ $Oxyz$ có gốc $O$ tại một góc sân, tia $Ox$ dọc theo chiều dài, tia $Oy$ dọc theo chiều rộng của sân, tia $Oz$ hướng thẳng lên trên (đơn vị: mét). Gọi $M(a;b;c)$ là điểm chính giữa mép trên của lưới. Tính $a+b+c.$`,
    15.9,
    tex`Đường giữa sân là $x=9$. Mép trên của lưới là đoạn $x=9$, $z=2{,}4$, $y$ từ $0$ đến $9$. Trung điểm $M(9;4{,}5;2{,}4)$.

$a+b+c=9+4{,}5+2{,}4=15{,}9.$`,
    "/de-1218/san-bong.svg",
    0.05,
  ),
  num(
    "q19",
    tex`Phần III · Câu 3. Trong không gian $Oxyz$ (mặt phẳng $(Oxy)$ là mặt đất, đơn vị trên mỗi trục là mét), một người điều khiển Flycam tại vị trí gốc tọa độ $O$. Bộ điều khiển có phạm vi kết nối tín hiệu là vùng không gian có bán kính tối đa $250\,\mathrm{m}$ tính từ $O$. Một chiếc Flycam đang bay ngang thẳng đều ở độ cao $150\,\mathrm{m}$. Tại thời điểm $t=0$ (giây), Flycam đang ở vị trí $A(-56;-192;150)$ và duy trì vectơ vận tốc $\vec{v}=(8;6;0)$ (đơn vị: m/s). Hỏi Flycam nằm trong phạm vi kết nối tín hiệu của bộ điều khiển trong bao nhiêu giây?`,
    32,
    tex`Vị trí $\overrightarrow{r}(t)=(-56+8t;-192+6t;150)$.

$|\overrightarrow{r}(t)|^2\le 250^2$ rút gọn thành $100t(t-32)\le 0$, tức $0\le t\le 32$.

Khoảng thời gian là $32$ giây. Ở hai đầu mút, khoảng cách đúng bằng $250\,\mathrm{m}$.`,
  ),
  num(
    "q20",
    tex`Phần III · Câu 4. Nồng độ của một loại thuốc trong máu của bệnh nhân (tính bằng mg/l) sau khi tiêm $t$ (giờ) được mô phỏng bởi hàm số $C(t)=-t^3+4{,}5t^2+12t$ (với $0\le t\le 6$). Biết rằng nồng độ thuốc trong máu của bệnh nhân liên tục tăng lên trong khoảng thời gian $(a;b)$ giờ, với khoảng $(a;b)$ là lớn nhất. Tính giá trị của biểu thức $S=b-a.$`,
    4,
    tex`$C'(t)=-3t^2+9t+12=-3(t-4)(t+1)$. Trên $[0;6]$, $C'(t)>0$ khi $0<t<4$.

Khoảng tăng lớn nhất là $(0;4)$, nên $S=4$.`,
  ),
  num(
    "q21",
    tex`Phần III · Câu 5. Một tấm bìa hình vuông $ABCD$ có cạnh bằng $10\,\mathrm{cm}$. Bạn An muốn tạo thành $1$ hình thang $MNPQ$ ($MN\parallel PQ$) biết $M,N,P,Q$ lần lượt nằm trên các cạnh $AD,AB,BC,CD$ sao cho đoạn $AN=3\,\mathrm{cm}$, $BP=4\,\mathrm{cm}$ (như hình minh họa). Tính diện tích hình thang $MNPQ$ nhỏ nhất bạn An có thể tạo được (làm tròn kết quả đến hàng phần mười của cm$^2$).`,
    49.4,
    tex`Đặt $AM=m$ (cm), $1{,}8<m<10$. Điều kiện $MN\parallel PQ$ cho diện tích

$$S(m)=\dfrac{7m}{2}+27+\dfrac{36}{m}.$$

$S'(m)=0$ khi $m=\sqrt{\dfrac{72}{7}}$. Giá trị nhỏ nhất là $27+6\sqrt{14}\approx 49{,}45$, làm tròn đến hàng phần mười là $49{,}4$.`,
    "/de-1218/hinh-vuong.svg",
    0.05,
  ),
  num(
    "q22",
    tex`Phần III · Câu 6. Cho hàm số $y=ax^3+bx^2+cx+d$ có đồ thị là đường cong như hình dưới. Có bao nhiêu số dương trong các số $a,b,c,d$?`,
    1,
    tex`Đồ thị đi từ phía trên bên trái xuống, cực tiểu ở bên trái trục tung, cực đại ở bên phải trục tung, rồi đi xuống. Vậy $a<0$. Cả hai cực trị nằm dưới trục hoành nên $d=y(0)<0$.

Hai hoành độ cực trị trái dấu nên $c$ cùng dấu với $-a$, tức $c>0$. Hai cực trị gần đối xứng qua trục tung nên $b=0$, không phải số dương.

Chỉ có $c$ dương. Đáp số $1$.`,
    "/de-1218/do-thi-cau-6-phu.svg",
  ),
];

export function de1218(): Quiz {
  return quiz({
    slug: "de-12-hoc-ki-1-de-1218",
    title: "Kiểm tra định kì HK1 Toán 12 – Mã đề 1218",
    summary:
      "Đề chính thức học kì I năm học 2026–2027, môn Toán lớp 12, Trường THPT Đoàn Thị Điểm, Hà Nội. Mã đề 1218, 90 phút, form 2025. Chưa gắn video chữa.",
    grade: "12",
    topic: "giai-tich",
    difficulty: "van-dung-cao",
    durationMinutes: 90,
    lessonSlug: "nguyen-ham-va-tich-phan",
    examType: "hoc-ki-1",
    examFormat: "thpt-2025",
    questions,
  });
}
