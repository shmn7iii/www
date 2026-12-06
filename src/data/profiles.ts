import type { IconDefinition } from "@fortawesome/fontawesome-common-types";
import { faGithub, faInstagram, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";

export type ProfileId = "shmn7iii" | "sttnbnb";

export type Link = {
  label: string;
  href: string;
  icon: IconDefinition;
};

export type Profile = {
  id: ProfileId;
  /** 右下のキャラクターの色 */
  color: string;
  /** キャラクターボタンの aria-label */
  characterLabel: string;
  title: string;
  /** タイトル下の顔文字 */
  greeting: string;
  /** 本文の段落 */
  paragraphs: string[];
  /** 本文の「Links」（空なら見出しごと出さない） */
  links: Link[];
};

export const DEFAULT_PROFILE: ProfileId = "shmn7iii";

export const profiles: Profile[] = [
  {
    id: "shmn7iii",
    color: "#f7d943",
    characterLabel: "shmn7iii のプロフィールを表示",
    title: "Shimamura Hayato",
    greeting: ":)",
    paragraphs: [
      "I am a software engineer in Fukuoka. Currently, I'm developing payment services with Ruby on Rails at a FinTech company.",
      "I studied Computer Science at Kindai University and dived into blockchain, especially Bitcoin and Stablecoins.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/shmn7iii", icon: faGithub },
      { label: "X", href: "https://x.com/shmn7iii", icon: faXTwitter },
      { label: "Instagram", href: "https://www.instagram.com/shmn7iii/", icon: faInstagram },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/shmn7iii/", icon: faLinkedin },
      { label: "Kakioki (Tech blog)", href: "https://kakioki.shmn7iii.ink/", icon: faGlobe },
    ],
  },
  {
    id: "sttnbnb",
    color: "#d4ddd7",
    characterLabel: "sttnbnb のプロフィールを表示",
    title: "sttnbnb",
    greeting: ":D",
    paragraphs: ["Satetsu nebaneba.", "Yo wo shinobu kari no sugata."],
    links: [],
  },
];
