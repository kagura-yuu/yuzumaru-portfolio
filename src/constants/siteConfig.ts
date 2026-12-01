export const themeColors = {
  primary: "#FACC15",
  secondary: "#475569",
  accent: "#F97316",
  background: "#FFFBEB",
  card: "#FFFFFF",
  subText: "#94A3B8",
};

export const siteConfig = {
  name: "YuzumaruWorks",
  creatorName: "ゆずまる",
  title: "YuzumaruWorks",
  seoTitle: "YuzumaruWorks | QAエンジニア＆クリエイターのポートフォリオ",
  description: "QAエンジニアの視点と、デザイン・Web・アプリづくりの実践をまとめたポートフォリオ。",
  url: "https://yuzumaru-works.com",
  ogImage: "/ogp.jpg",
  keywords: ["QA Engineer", "ポートフォリオ", "Web制作", "Next.js", "LINEスタンプ", "たびのしおり", "SeaAudioWorks", "ゆずまる", "Yuzumaru"],
  googleAnalyticsId: "G-XXXXXXXXXX",
  sns: {
    x: "https://x.com/YuzumaruWorks",
    twitter: "https://x.com/YuzumaruWorks",
    github: "https://github.com/kagura-yuu",
    note: "https://note.com/yuzumaru_works",
    lineStamp: "https://store.line.me/stickershop/author/5966269/ja",
  },
  categories: [
    {
      id: "design",
      label: "Design",
      title: "スタンプ・デザイン",
      description: "LINEスタンプを中心に、キャラクターと日常の絵を作っています。",
    },
    {
      id: "web",
      label: "Web",
      title: "Webサイト",
      description: "知人の教室サイトを、公開後も季節に合わせて整えています。",
    },
    {
      id: "music",
      label: "Music",
      title: "音楽レーベル",
      description: "AIアーティストの楽曲を制作・販売する音楽レーベル「SeaAudioWorks」の活動です。",
    },
    {
      id: "systems",
      label: "App",
      title: "アプリ・仕組み",
      description: "公開中のWebサービスと、絶賛開発中の家族向けアプリ。",
    },
  ],
  musicSchool: {
    title: "田中久美子音楽教室",
    url: "https://tanakakumiko-music-school.com/",
    category: "Web / 継続",
    tech: ["Next.js", "Tailwind", "Vercel"],
    image: "/works/piano-school-pc.jpg",
    imageMobile: "/works/piano-school-sp.jpg",
    imageInstructor: "/works/piano-school-pc-instructor.jpg",
    lineImage: "/works/piano-line-richmenu.jpg",
    seasons: [
      { label: "公開中（新学期・残暑）", image: "/works/piano-school-pc.jpg" },
      { label: "夏のビジュアル", image: "/works/season-summer.png" },
      { label: "秋のビジュアル", image: "/works/season-autumn.jpg" },
    ],
  },
  tabiShiori: {
    title: "たびのしおり",
    url: "https://tabi-no-shiori.net",
    launched: "2026.9.18",
    tagline: "旅の準備から、行ったきろくまで。",
    category: "App / 公開",
    tech: ["React", "TypeScript", "Firebase"],
    image: "/works/tabi-shiori-pc.jpg",
    imageMobile: "/works/tabi-shiori-sp.jpg",
    imageSamples: "/works/tabi-shiori-samples.jpg",
  },
  seaAudioWorks: {
    name: "SeaAudioWorks",
    catchphrase: "海のように深く、音のように自由に。",
    category: "Music / 公開",
    description:
      "生成AIを相棒に、AIアーティストの楽曲を制作・販売している個人の音楽レーベルです。",
    url: "https://music.yuzumaru-works.com/",
    boothUrl: "https://seaaudioworks.booth.pm/",
  },
  stampSeries: [
    {
      id: "yuzumaru",
      title: "ゆずまるの日常",
      blurb: "挨拶・家族・リモート。ゆるふわ系の日常。",
      image: "/stamps/yuzumaru_daily_greetings_family_preview.png",
      url: "https://store.line.me/stickershop/product/33083974/ja",
    },
    {
      id: "family",
      title: "がんばるパパの日常",
      blurb: "仕事帰り、育児、ひと息。家族のやりとり向け。",
      image: "/stamps/33052402_preview.png",
      url: "https://store.line.me/stickershop/product/33052402/ja",
    },
    {
      id: "shu",
      title: "シュウの日常",
      blurb: "ミニチュアシュナウザーの、ちょっとした仕草。",
      image: "/stamps/33051614_preview.png",
      url: "https://store.line.me/stickershop/product/33051614/ja",
    },
    {
      id: "music",
      title: "音大生・音楽の日常",
      blurb: "レッスン、合唱、ピアノの先生まわり。",
      image: "/stamps/33055065_preview.png",
      url: "https://store.line.me/stickershop/product/33055065/ja",
    },
  ],
};

export const navItems = [
  { href: "#about", label: "Profile" },
  { href: "#works", label: "Works" },
  { href: "#contact", label: "Contact" },
];
