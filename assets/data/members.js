/* ==========================================================================
   Kim Lab — member roster (single source of truth)
   Add / edit members here; team.html and member.html auto-update.
   Photo files go in assets/img/team/<id>.jpg  (square crop works best).
   If a photo is missing, initials are shown instead.
   ========================================================================== */

window.MEMBERS = [
  {
    id: "eunha-kim",
    name: "Eunha Kim",
    nameKor: "김은하",
    degree: "Ph.D.",
    role: "Principal Investigator",
    group: "pi",
    since: "",
    photo: "assets/img/team/eunha-kim.jpg",
    email: "Eunha_Kim@korea.ac.kr",
    phone: "+82-2-2286-1398",
    office: "Building 1, Room 5403",
    bio: [
      "Eunha leads the Kim Lab at Korea University College of Medicine, where her group investigates how the immune system shapes brain development, circuit function, and behavior."
    ],
    education: [
      "B.S., M.S. — Handong Global University, Department of Life Sciences",
      "Ph.D. — KAIST, Department of Biological Sciences",
      "Postdoctoral fellow — Harvard Medical School (Jun R. Huh Lab)"
    ],
    interests: ["Neuro-Immmune Interaction", "Maternal-Fetal Interaction", "Host-Microbe Interaction"],
    links: {
      scholar: "",
      orcid: "https://orcid.org/0000-0001-7041-1727",
      linkedin: ""
    }
  },

  // -------- Postdocs / Research associates --------
  {
    id: "jisun-yoo",
    name: "Jisun Yoo",
    nameKor: "유지선",
    degree: "Ph.D.",
    role: "Brain Pool Research Fellow",
    group: "postdoc",
    since: "Since Fall 2025",
    photo: "assets/img/team/jisun-yoo.jpg",
    email: "",
    bio: ["Jisun joined the lab as a Brain Pool Research Fellow in Fall 2025."],
    interests: []
  },
  {
    id: "sejong-jin",
    name: "Sejong Jin",
    nameKor: "진세종",
    degree: "M.D., Ph.D.",
    role: "Research Associate · Lecturer",
    group: "postdoc",
    since: "Since Spring 2025",
    photo: "assets/img/team/sejong-jin.jpg",
    email: "",
    bio: ["Sejong is a physician-scientist bringing clinical expertise to the lab's neuro-immune program."],
    interests: []
  },

  // -------- Graduate students --------
  {
    id: "hyeyoon-kim",
    name: "Hyeyoon Kim",
    nameKor: "김혜윤",
    degree: "M.S.",
    role: "PhD Program",
    group: "grad",
    since: "Since Spring 2025",
    photo: "assets/img/team/hyeyoon-kim.jpg",
    bio: [],
    interests: []
  },
  {
    id: "joori-kang",
    name: "Joori Kang    ",
    nameKor: "강주리",
    degree: "B.S.",
    role: "MS-PhD Program",
    group: "grad",
    since: "Since Spring 2023",
    photo: "assets/img/team/joori-kang.jpg",
    bio: [],
    interests: []
  },
  {
    id: "taeyoung-lee",
    name: "Taeyoung Lee",
    nameKor: "이태영",
    degree: "B.S.",
    role: "MS-PhD Program",
    group: "grad",
    since: "Since Spring 2023",
    photo: "assets/img/team/taeyoung-lee.jpg",
    bio: [],
    interests: []
  },
  {
    id: "jeongwoo-yu",
    name: "Jeongwoo Yu",
    nameKor: "유정우",
    degree: "B.S.",
    role: "MS-PhD Program",
    group: "grad",
    since: "Since Fall 2023",
    photo: "assets/img/team/jeongwoo-yu.jpg",
    bio: [],
    interests: []
  },
  {
    id: "junyong-shim",
    name: "Junyong Shim",
    nameKor: "심준용",
    degree: "B.S.",
    role: "MS-PhD Program",
    group: "grad",
    since: "Since Spring 2024",
    photo: "assets/img/team/junyong-shim.jpg",
    bio: [],
    interests: []
  },
  {
    id: "hyeokbin-kwon",
    name: "Hyeokbin Kwon",
    nameKor: "권혁빈",
    degree: "B.S.",
    role: "MS-PhD Program",
    group: "grad",
    since: "Since Fall 2024",
    photo: "assets/img/team/hyeokbin-kwon.jpg",
    bio: [],
    interests: []
  },
  {
    id: "minjeong-koh",
    name: "Minjeong Koh",
    nameKor: "고민정",
    degree: "B.S.",
    role: "MS-PhD Program",
    group: "grad",
    since: "Since Spring 2026",
    photo: "assets/img/team/minjeong-koh.jpg",
    bio: [],
    interests: []
  },

  // -------- Staff & interns --------
  {
    id: "yumi-yang",
    name: "Yumi Yang",
    nameKor: "양유미",
    degree: "B.S.",
    role: "Gnotobiotic facility manager",
    group: "staff",
    since: "Since Spring 2025",
    photo: "assets/img/team/yumi-yang.jpg",
    bio: ["Yumi manages the lab's germ-free and gnotobiotic mouse facility."],
    interests: []
  },
  {
    id: "mijeong-ha",
    name: "Mijeong Ha",
    nameKor: "하미정",
    degree: "B.S.",
    role: "Administrator",
    group: "staff",
    since: "Since Fall 2022",
    photo: "assets/img/team/mijeong-ha.jpg",
    bio: [""],
    interests: []
  }
];

window.MEMBER_GROUPS = [
  { key: "pi", label: "Principal Investigator" },
  { key: "postdoc", label: "Postdoctoral fellows & research associates" },
  { key: "grad", label: "Graduate students" },
  { key: "staff", label: "Research staff & interns" }
];

/* --------------------------------------------------------------------------
   Alumni
   -------------------------------------------------------------------------- */

window.ALUMNI = [
  // ------ Former postdoctoral fellows ------
  {
    id: "seungeun-park",
    name: "Seung Eun Park",
    nameKor: "박승은",
    degree: "Ph.D.",
    role: "Postdoctoral Fellow",
    group: "postdoc-alumni",
    years: "2023 – 2024",
    now: "MSKCC"
  },
  {
    id: "jiyoon-beon",
    name: "Jiyoon Beon",
    nameKor: "변지윤",
    degree: "Ph.D.",
    role: "Postdoctoral Fellow",
    group: "postdoc-alumni",
    years: "2022 – 2023",
    now: "University of Miami"
  },

  // ------ Former students & research program participants ------
  { id: "juhyeong-moon", name: "Juhyeong Moon", nameKor: "문주형", role: "Student Intern", group: "student-alumni", years: "2025" },
  { id: "halim-yun", name: "Halim Yun", nameKor: "윤하림", role: "Student Intern · Research Program @ KUCM", group: "student-alumni", years: "2025" },
  { id: "chaerin-park", name: "Chaerin Park", nameKor: "박채린", role: "Research Program @ KUCM", group: "student-alumni", years: "2025" },
  { id: "soohee-jang", name: "Soohee Jang", nameKor: "장수희", role: "Student Intern", group: "student-alumni", years: "Summer 2025" },
  { id: "myounghun-you", name: "Myounghun You", nameKor: "유명훈", role: "Student Intern", group: "student-alumni", years: "Spring 2025" },
  { id: "yoonah-kim", name: "Yoon Ah Kim", nameKor: "김윤아", role: "Research Program @ KUCM", group: "student-alumni", years: "2024" },
  { id: "jaeyeon-lim", name: "Jaeyeon Lim", nameKor: "임재연", role: "Research Program @ KUCM", group: "student-alumni", years: "2024" },
  { id: "doyeon-yun", name: "Doyeon Yun", nameKor: "윤도연", role: "Research Program @ KUCM", group: "student-alumni", years: "2024" },
  { id: "hyunji-lee", name: "Hyunji Lee", nameKor: "이현지", role: "Student Intern", group: "student-alumni", years: "Fall 2024" },
  { id: "hyun-je", name: "Hyun Je", nameKor: "제현", role: "Student Intern", group: "student-alumni", years: "Winter 2024" },
  { id: "jeonghyun-woo", name: "Jeonghyun Woo", nameKor: "우정현", role: "Student Intern", group: "student-alumni", years: "Winter 2024" },
  { id: "yiseul-kim", name: "Yiseul Kim", nameKor: "김이슬", role: "Student Intern", group: "student-alumni", years: "Summer 2023" },
  { id: "ile-kim", name: "Ile Kim", nameKor: "김이레", role: "Student Intern", group: "student-alumni", years: "Summer 2023" },
  { id: "sangbeen-woo", name: "Sangbeen Woo", nameKor: "우상빈", role: "Student Intern", group: "student-alumni", years: "Summer 2023" },
  { id: "ruha-lee", name: "Ruha Lee", nameKor: "이루하", role: "Student Intern", group: "student-alumni", years: "Summer 2023" },
  { id: "daehoon-kim", name: "Daehoon Kim", nameKor: "김대훈", role: "Student Intern", group: "student-alumni", years: "Summer 2023" }
];

window.ALUMNI_GROUPS = [
  { key: "postdoc-alumni", label: "Former postdoctoral fellows" },
  { key: "student-alumni", label: "Former students & interns" }
];
