import { Icons } from "../components/icons";
import { CodeIcon, HomeIcon, MailIcon } from "lucide-react";

export const DATA = {
  name: "Yunus Emre Yavuz",
  initials: "YY",
  url: "https://yuemya.de",
  location: "Munich, Germany",
  locationLink: "https://www.google.com/maps/place/munich",
  description:
    "student & software developer",
  summary:
    "I design and build software in Munich. I work for freelance clients and as a working student at Rohde & Schwarz, and I study Human Computer Interaction at LMU.",
  avatarUrl: "/me.jpg",
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects", icon: CodeIcon, label: "Projects" },
    { href: "/contact", icon: MailIcon, label: "Contact" },
  ],
  contact: {
    email: "yunus@yuemya.de",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        userName: "yunuseyvz",
        url: "https://github.com/yunuseyvz",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/yunuseyvz/",
        icon: Icons.linkedin,

        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Rohde & Schwarz",
      href: "https://www.rohde-schwarz.com/",
      badges: [],
      location: "Munich, Germany",
      title: "Working Student in Software Development",
      logoUrl: "/rs.png",
      period: "since 2025",
      description:
        "Fullstack development of a customer-oriented automation system for end-to-end testing in the mobile communications domain.",
    },
    {
      company: "MTU Aero Engines",
      href: "https://www.mtu.de/de/",
      badges: [],
      location: "Munich, Germany",
      title: "Working Student in IT Quality & IT Governance",
      logoUrl: "/mtu.svg",
      period: "2022 – 2024",
      description:
        "Provided assistance in Software Asset Management by organizing, cataloging, and maintaining the company’s software inventory, including licenses, subscriptions, and usage data.",
    },
    {
      company: "Münchener Hypothekenbank",
      badges: [],
      href: "https://www.mhb.de/de",
      location: "Munich, Germany",
      title: "Working Student in Private Client Real Estate Financing",
      logoUrl: "/mhb.svg",
      period: "2019 – 2020",
      description:
        "Reviewed documents, requested missing documentation, maintained data in SAP, and corresponded with customers, notaries, and banks.",
    },
  ],
  /** Clients, linked to their project pages. */
  freelance: [
    {
      company: "Amfelio",
      href: "/projects/amfeliode-recruiting-platform",
      title: "Website and applicant management",
      logoUrl: "/amfelio.png",
      period: "since 2026",
    },
    {
      company: "Dolphin Market",
      href: "/projects/dolphinmarketde-full-stack-web-app",
      title: "Full-stack suite: web, desktop, phone",
      logoUrl: "/dolphinmarket.png",
      period: "since 2024",
    },
  ],
  education: [
    {
      school: "LMU Munich",
      href: "https://lmu.de",
      degree: "Human Computer Interaction (M.Sc.)",
      logoUrl: "/lmu.svg",
      period: "since 2024",
      description: "",
      thesis: "",
    },
    {
      school: "LMU Munich",
      href: "https://lmu.de",
      degree: "Media Informatics (B.Sc.)",
      logoUrl: "/lmu.svg",
      period: "2019 – 2024",
      description: "Thesis: Evaluating the Effectiveness of Phishing Warnings in Email Clients",
      thesis: "/bachelorthesis",
    },
  ], 
} as const;
