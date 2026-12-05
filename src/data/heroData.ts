export const heroData = {
  title: "Hey, I'm Jhex",
  subtitle: "Junior Cybersecurity Engineer · AppSec · Pentesting · DevSecOps",
  description:
    "Computer Engineering graduate and current <em>Master's student in Cybersecurity</em>. I build secure web applications, automate infrastructure with <em>Docker and CI/CD</em>, and assess risk using <em>CVSS v4.0</em>.",

  isAvailable: true, // Change this to false if you want to show the "Busy" status instead of "Open to Work"

  status: {
    available: {
      label: "Open to Work",
      icon: "Linkedin",
      href: "https://www.linkedin.com/in/jose-luis-venega-sánchez-817a65285",
      borderColor: "green-900",
      textColor: "text-green-400",
      bgColor: "bg-green-500",
    },
    busy: {
      label: "Busy",
      borderColor: "red-500",
      textColor: "text-red-500",
      bgColor: "bg-red-500",
    },
  },
  buttons: [
    {
      label: "Get In Touch!",
      icon: "Mail",
    },
    {
      label: "CV",
      href: "/files/Jose Luis Venega Sánchez.pdf",
      icon: "Download",
    },
    {
      label: "Labs completed",
      href: "/blog",
      icon: "Terminal",
    },
  ],
  socialLinks: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jose-luis-venega-sánchez-817a65285",
      icon: "/images/In.svg",
    },
    {
      label: "GitHub",
      href: "https://www.github.com/Joseeelv",
      icon: "/images/github.svg",
    },
    {
      label: "TryHackMe",
      href: "https://tryhackme.com/p/joseelv",
      image: "/images/thm.svg",
    },
  ],
};
