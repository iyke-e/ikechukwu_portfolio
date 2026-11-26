import type { StaticImageData } from "next/image";

export type StackProp = {
  name: string;
  icon?: StaticImageData | string;
};

export interface ProjectProp {
  featured: boolean;
  category: string;
  subtitle?: string;
  status?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  name: string;
  description: string;
  stack: StackProp[];
  liveUrl: string;
  sourceUrl: string;
  imageUrl: string | StaticImageData;
  tags: string[];
  projectType: string[];
}

export const project: ProjectProp[] = [
  {
    featured: true,
    category: "mobile",
    subtitle: "Location-based social app · Flutter",
    status: "Store in progress",
    name: "LincHere",
    description:
      "Location-based social app that helps people at the same café, bar, or lounge connect in person. Primary mobile frontend developer — built the privacy-first Private Mode and “I’m Here” opt-in venue flow from UI implementation to backend API integration.",
    stack: [
      { name: "Flutter" },
      { name: "Riverpod" },
      { name: "Dio" },
      { name: "Socket.IO" },
    ],
    liveUrl: "",
    sourceUrl: "",
    imageUrl: "",
    tags: ["Mobile", "Flutter", "Social"],
    projectType: ["Mobile App"],
  },
  {
    featured: true,
    category: "mobile",
    subtitle: "News & media app · React Native",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.talentfactoryafrica.voiceoftheeast",
    appStoreUrl:
      "https://apps.apple.com/us/app/voice-of-the-east/id6795075535",
    name: "Voice of the East",
    description:
      "News and media mobile app built and released as lead mobile developer. Delivered authentication, offline reading, push notifications, and Android App Links, owning the Google Play release end to end.",
    stack: [
      { name: "React Native" },
      { name: "Expo" },
      { name: "Zustand" },
      { name: "Node.js" },
    ],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.talentfactoryafrica.voiceoftheeast",
    sourceUrl: "",
    imageUrl: "",
    tags: ["Mobile", "React Native", "Media"],
    projectType: ["Mobile App"],
  },
  {
    featured: true,
    category: "mobile",
    subtitle: "Financial investment app · Flutter",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.issl.bankeasyap4candourcrest",
    name: "Crestmonie",
    description:
      "Financial investment platform (BankEasy) with real-time data features. Built reusable financial dashboard components and integrated backend APIs using Flutter and Firebase.",
    stack: [
      { name: "Flutter" },
      { name: "Firebase" },
      { name: "Node.js" },
      { name: "REST API" },
    ],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.issl.bankeasyap4candourcrest",
    sourceUrl: "",
    imageUrl: "",
    tags: ["Mobile", "Flutter", "Fintech"],
    projectType: ["Mobile App"],
  },
];
