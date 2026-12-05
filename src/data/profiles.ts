export type ProfileId = "shmn7iii" | "sttnbnb";

export type Link = {
  label: string;
  href: string;
};

export type Profile = {
  id: ProfileId;
  /** 右下のキャラクターの色 */
  color: string;
  /** キャラクターボタンの aria-label */
  characterLabel: string;
  title: string;
  /** 本文の段落 */
  paragraphs: string[];
  /** 本文の「Links」 */
  links: Link[];
  /** フッター右側のリンク */
  footerLinks: Link[];
};

export const DEFAULT_PROFILE: ProfileId = "shmn7iii";

export const profiles: Profile[] = [
  {
    id: "shmn7iii",
    color: "#f7d943",
    characterLabel: "shmn7iii のプロフィールを表示",
    title: "Shimamura Hayato",
    paragraphs: [
      "I am a software engineer in Fukuoka, Japan. Currently, I'm working at a FinTech company and developing a payment service with Ruby on Rails.",
      "I learned computer science at Kindai University and did research on blockchain, especially Bitcoin and stablecoin.",
      "Syumi de kamera yattari suruyo.",
    ],
    links: [
      { label: "Kaikioki (Tech blog)", href: "https://blog.shmn7iii.ink/" },
      { label: "Honjitsu (Daily blog)", href: "https://honjitsu.shmn7iii.ink/" },
    ],
    footerLinks: [
      { label: "X", href: "https://x.com/shmn7iii" },
      { label: "Instagram", href: "https://www.instagram.com/shmn7iii/" },
      { label: "GitHub", href: "https://github.com/shmn7iii" },
    ],
  },
  {
    id: "sttnbnb",
    color: "#d4ddd7",
    characterLabel: "sttnbnb のプロフィールを表示",
    // TODO(placeholder): sttnbnb の文面をいただいたら差し替える
    title: "sttnbnb",
    paragraphs: [
      "[PLACEHOLDER] sttnbnb の紹介文が入ります。",
    ],
    links: [],
    // TODO(placeholder): GitHub 以外のリンクをいただいたら差し替える
    footerLinks: [
      { label: "GitHub", href: "https://github.com/sttnbnb" },
    ],
  },
];
