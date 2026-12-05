type SlideMedia = { imageUrl?: string; pdfUrl?: string };

export type SlideCheck = {
  kind: "check";
  title: string;
  prompt: string;
  choices: { id: string; text: string }[];
  correctId: string;
  feedback: string;
};

export type Slide = SlideMedia &
  (
    | { kind: "cover"; title: string; text: string }
    | { kind: "theory"; title: string; points: string[] }
    | { kind: "example"; title: string; prompt: string; steps: string[] }
    | SlideCheck
    | { kind: "summary"; title: string; points: string[] }
  );

export type SlideLesson = {
  slug: string;
  title: string;
  grade: "9" | "10" | "11" | "12";
  topic: string;
  summary: string;
  youtubeId?: string;
  /** Số nhỏ hiện trước. Bài có sẵn dùng thứ tự trong mã nguồn. */
  order?: number;
  pdfUrl?: string;
  slides: Slide[];
};

export const slideLessons: SlideLesson[] = [
  {
    slug: "toan-9-can-bac-hai",
    grade: "9",
    topic: "Căn thức",
    title: "Căn bậc hai và điều kiện xác định",
    summary: "Căn bậc hai số học, điều kiện của biểu thức dưới dấu căn và vài phép tính đầu.",
    slides: [
      { kind: "cover", title: "Căn bậc hai", text: "Với $a\\ge 0$, $\\sqrt{a}$ là số không âm có bình phương bằng $a$." },
      { kind: "theory", title: "Ba ý cần nhớ", points: [
        String.raw`$\sqrt{a}$ chỉ xác định khi $a\ge 0$.`,
        String.raw`$(\sqrt{a})^2=a$ với $a\ge 0$, và $\sqrt{a^2}=|a|$.`,
        String.raw`$\sqrt{a}\cdot\sqrt{b}=\sqrt{ab}$ khi $a\ge 0$, $b\ge 0$.`,
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Tìm điều kiện để $\sqrt{2x-6}$ có nghĩa, rồi tính giá trị khi $x=5$.`, steps: [
        String.raw`Biểu thức có nghĩa khi $2x-6\ge 0$, tức $x\ge 3$.`,
        String.raw`Với $x=5$: $\sqrt{10-6}=\sqrt{4}=2$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: String.raw`$\sqrt{9}$ bằng bao nhiêu?`, choices: [
        { id: "a", text: "3" }, { id: "b", text: "−3" }, { id: "c", text: "81" },
      ], correctId: "a", feedback: "Căn bậc hai số học luôn không âm, nên $\\sqrt{9}=3$." },
      { kind: "summary", title: "Chốt", points: ["Viết điều kiện trước khi biến đổi.", "Không lấy giá trị âm của căn số học."] },
    ],
  },
  {
    slug: "toan-9-rut-gon-can",
    grade: "9",
    topic: "Căn thức",
    title: "Rút gọn biểu thức chứa căn",
    summary: "Đưa thừa số ra khỏi căn, trục căn thức ở mẫu và rút gọn một biểu thức.",
    slides: [
      { kind: "cover", title: "Rút gọn căn thức", text: "Đưa thừa số chính phương ra khỏi căn, rồi trục mẫu nếu cần." },
      { kind: "theory", title: "Hai quy tắc", points: [
        String.raw`$\sqrt{a^2b}=|a|\sqrt{b}$ khi $b\ge 0$.`,
        String.raw`$\dfrac{1}{\sqrt{a}}=\dfrac{\sqrt{a}}{a}$ khi $a>0$.`,
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Rút gọn $A=\sqrt{18}-\sqrt{8}$.`, steps: [
        String.raw`$\sqrt{18}=\sqrt{9\cdot 2}=3\sqrt{2}$, $\sqrt{8}=\sqrt{4\cdot 2}=2\sqrt{2}$.`,
        String.raw`$A=3\sqrt{2}-2\sqrt{2}=\sqrt{2}$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: String.raw`$\sqrt{50}$ bằng`, choices: [
        { id: "a", text: String.raw`$5\sqrt{2}$` }, { id: "b", text: String.raw`$25\sqrt{2}$` }, { id: "c", text: "10" },
      ], correctId: "a", feedback: String.raw`$\sqrt{50}=\sqrt{25\cdot 2}=5\sqrt{2}$.` },
      { kind: "summary", title: "Chốt", points: ["Tìm thừa số chính phương lớn nhất.", "Chỉ cộng trừ các hạng tử cùng phần căn."] },
    ],
  },
  {
    slug: "toan-10-parabol",
    grade: "10",
    topic: "Hàm số bậc hai",
    title: "Parabol y = ax² + bx + c",
    summary: "Đỉnh, trục đối xứng và bề lõm của đồ thị hàm bậc hai.",
    slides: [
      { kind: "cover", title: "Hàm bậc hai", text: String.raw`Đồ thị $y=ax^2+bx+c$ ($a\neq 0$) là một parabol.` },
      { kind: "theory", title: "Đọc hệ số a và đỉnh", points: [
        String.raw`$a>0$: bề lõm quay lên. $a<0$: bề lõm quay xuống.`,
        String.raw`Đỉnh $I\left(-\dfrac{b}{2a};-\dfrac{\Delta}{4a}\right)$, trục đối xứng $x=-\dfrac{b}{2a}$.`,
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Tìm đỉnh của $y=x^2-4x+1$.`, steps: [
        String.raw`$a=1>0$, parabol quay lên. Hoành độ đỉnh $x=2$.`,
        String.raw`Tung độ $y=4-8+1=-3$. Đỉnh $I(2;-3)$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: String.raw`Parabol $y=-2x^2+x$ quay về phía nào?`, choices: [
        { id: "a", text: "Quay xuống" }, { id: "b", text: "Quay lên" }, { id: "c", text: "Là đường thẳng" },
      ], correctId: "a", feedback: "Hệ số $a=-2<0$ nên bề lõm quay xuống." },
      { kind: "summary", title: "Chốt", points: ["Dấu của a quyết định bề lõm.", "Đỉnh nằm trên trục đối xứng."] },
    ],
  },
  {
    slug: "toan-10-bien-thien-bac-hai",
    grade: "10",
    topic: "Hàm số bậc hai",
    title: "Chiều biến thiên của hàm bậc hai",
    summary: "Đồng biến, nghịch biến trên từng khoảng xác định bởi hoành độ đỉnh.",
    slides: [
      { kind: "cover", title: "Chiều biến thiên", text: "Parabol đổi chiều tại hoành độ đỉnh." },
      { kind: "theory", title: "Bảng ngắn", points: [
        String.raw`Nếu $a>0$, hàm nghịch biến trên $(-\infty;-\frac{b}{2a}]$ và đồng biến trên $[-\frac{b}{2a};+\infty)$.`,
        String.raw`Nếu $a<0$, chiều biến thiên ngược lại.`,
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Xét chiều biến thiên của $y=x^2-4x+1$.`, steps: [
        String.raw`Đỉnh có hoành độ $2$, $a>0$.`,
        String.raw`Nghịch biến trên $(-\infty;2]$, đồng biến trên $[2;+\infty)$. Giá trị nhỏ nhất là $-3$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: String.raw`Hàm $y=-x^2$ đạt giá trị lớn nhất bằng`, choices: [
        { id: "a", text: "0" }, { id: "b", text: "1" }, { id: "c", text: "Không có" },
      ], correctId: "a", feedback: "Đỉnh là $(0;0)$ và parabol quay xuống, nên giá trị lớn nhất là $0$." },
      { kind: "summary", title: "Chốt", points: ["Tìm hoành độ đỉnh trước.", "Giá trị lớn nhất hoặc nhỏ nhất nằm tại đỉnh nếu xét trên $\\mathbb{R}$."] },
    ],
  },
  {
    slug: "toan-11-dao-ham-quy-tac",
    grade: "11",
    topic: "Đạo hàm",
    title: "Quy tắc tính đạo hàm",
    summary: "Đạo hàm của tổng, tích, thương và lũy thừa, dùng trong chương trình lớp 11.",
    slides: [
      { kind: "cover", title: "Đạo hàm", text: String.raw`Đạo hàm $f'(x_0)$ là tốc độ biến thiên tức thời của $f$ tại $x_0$.` },
      { kind: "theory", title: "Bốn quy tắc hay dùng", points: [
        String.raw`$(u+v)'=u'+v'$, $(ku)'=ku'$.`,
        String.raw`$(uv)'=u'v+uv'$, $\left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$.`,
        String.raw`$(x^n)'=nx^{n-1}$ với $n$ nguyên dương.`,
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Tính đạo hàm của $f(x)=x^3-2x+5$.`, steps: [
        String.raw`Đạo hàm từng hạng tử: $(x^3)'=3x^2$, $(-2x)'=-2$, hằng số có đạo hàm $0$.`,
        String.raw`$f'(x)=3x^2-2$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: String.raw`Đạo hàm của $x^2$ là`, choices: [
        { id: "a", text: "2x" }, { id: "b", text: "x" }, { id: "c", text: "2" },
      ], correctId: "a", feedback: "$(x^2)'=2x$." },
      { kind: "summary", title: "Chốt", points: ["Tách tổng trước khi đạo hàm.", "Với thương, nhớ bình phương mẫu."] },
    ],
  },
  {
    slug: "toan-11-tiep-tuyen",
    grade: "11",
    topic: "Đạo hàm",
    title: "Phương trình tiếp tuyến",
    summary: "Tiếp tuyến của đồ thị tại một điểm, viết từ hệ số góc là đạo hàm.",
    slides: [
      { kind: "cover", title: "Tiếp tuyến", text: String.raw`Tại điểm có hoành độ $x_0$, hệ số góc của tiếp tuyến là $f'(x_0)$.` },
      { kind: "theory", title: "Công thức", points: [
        String.raw`Tiếp tuyến tại $M(x_0;f(x_0))$: $y=f'(x_0)(x-x_0)+f(x_0)$.`,
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Viết tiếp tuyến của $y=x^2$ tại $x_0=1$.`, steps: [
        String.raw`$y'=2x$, nên hệ số góc bằng $2$. Điểm tiếp xúc là $(1;1)$.`,
        String.raw`Phương trình: $y=2(x-1)+1=2x-1$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: String.raw`Hệ số góc tiếp tuyến của $y=x^2$ tại $x=0$ là`, choices: [
        { id: "a", text: "0" }, { id: "b", text: "1" }, { id: "c", text: "2" },
      ], correctId: "a", feedback: "$y'=2x$ tại $x=0$ bằng $0$. Tiếp tuyến nằm ngang." },
      { kind: "summary", title: "Chốt", points: ["Tính $f(x_0)$ và $f'(x_0)$ trước.", "Thay vào dạng $y=k(x-x_0)+y_0$."] },
    ],
  },
  {
    slug: "toan-12-chieu-bien-thien",
    grade: "12",
    topic: "Ứng dụng đạo hàm khảo sát hàm số",
    title: "Dấu đạo hàm và chiều biến thiên",
    summary: "Dùng bảng xét dấu f' để kết luận khoảng đồng biến, nghịch biến.",
    slides: [
      { kind: "cover", title: "Khảo sát bằng đạo hàm", text: "Dấu của đạo hàm cho biết hàm đang tăng hay giảm." },
      { kind: "theory", title: "Quy tắc", points: [
        String.raw`$f'(x)\ge 0$ trên khoảng $K$ thì $f$ đồng biến trên $K$.`,
        String.raw`$f'(x)\le 0$ trên khoảng $K$ thì $f$ nghịch biến trên $K$.`,
        "Điểm $f'$ đổi dấu là điểm cực trị.",
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Xét $f(x)=x^3-3x$.`, steps: [
        String.raw`$f'(x)=3x^2-3=3(x-1)(x+1)$.`,
        String.raw`$f'<0$ trên $(-1;1)$, $f'>0$ ngoài đoạn đó. Cực đại tại $x=-1$, cực tiểu tại $x=1$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: "Nếu f' đổi từ âm sang dương tại x0 thì", choices: [
        { id: "a", text: "x0 là điểm cực tiểu" }, { id: "b", text: "x0 là điểm cực đại" }, { id: "c", text: "f không có cực trị" },
      ], correctId: "a", feedback: "Đạo hàm đổi từ âm sang dương: hàm đang giảm rồi tăng, đó là cực tiểu." },
      { kind: "summary", title: "Chốt", points: ["Giải f'(x)=0.", "Lập bảng dấu trước khi kết luận cực trị."] },
    ],
  },
  {
    slug: "toan-12-gia-tri-lon-nhat",
    grade: "12",
    topic: "Ứng dụng đạo hàm khảo sát hàm số",
    title: "Giá trị lớn nhất trên một đoạn",
    summary: "So sánh giá trị tại hai đầu mút và tại các điểm tới hạn trong đoạn.",
    slides: [
      { kind: "cover", title: "GTLN và GTNN trên đoạn", text: "Trên đoạn kín, hàm liên tục đạt giá trị lớn nhất và nhỏ nhất." },
      { kind: "theory", title: "Các bước", points: [
        "Tìm các điểm trong đoạn mà đạo hàm bằng 0.",
        "Tính f tại các điểm đó và tại hai đầu mút.",
        "Số lớn nhất là GTLN, số nhỏ nhất là GTNN.",
      ]},
      { kind: "example", title: "Ví dụ", prompt: String.raw`Tìm GTLN và GTNN của $y=x^3-3x$ trên $[-2;2]$.`, steps: [
        String.raw`Điểm tới hạn trong đoạn: $x=-1$ và $x=1$.`,
        String.raw`$y(-2)=-2$, $y(-1)=2$, $y(1)=-2$, $y(2)=2$. GTLN $=2$, GTNN $=-2$.`,
      ]},
      { kind: "check", title: "Kiểm tra nhanh", prompt: "GTLN trên một đoạn có thể đạt tại", choices: [
        { id: "a", text: "Đầu mút hoặc điểm f'=0" }, { id: "b", text: "Chỉ tại đầu mút trái" }, { id: "c", text: "Chỉ khi f'=0 ngoài đoạn" },
      ], correctId: "a", feedback: "Phải so cả đầu mút và các điểm tới hạn nằm trong đoạn." },
      { kind: "summary", title: "Chốt", points: ["Không bỏ đầu mút.", "Chỉ lấy điểm tới hạn thuộc đoạn đang xét."] },
    ],
  },
];

export function getSlideLessons() {
  return slideLessons;
}

export function getSlideLesson(slug: string) {
  return slideLessons.find((lesson) => lesson.slug === slug);
}

export function topicsForGrade(grade: SlideLesson["grade"], source: SlideLesson[] = slideLessons) {
  const lessons = source.filter((lesson) => lesson.grade === grade);
  const topics = new Map<string, SlideLesson[]>();
  for (const lesson of lessons) {
    const list = topics.get(lesson.topic) ?? [];
    list.push(lesson);
    topics.set(lesson.topic, list);
  }
  return [...topics.entries()].map(([title, items]) => ({ title, items }));
}
