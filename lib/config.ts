export const SOCIAL_LINKS = {
  github: "https://github.com/Pookie-n-Rookie",
  linkedin: "https://linkedin.com/in/swarnendu-banerjee",
  leetcode: "https://leetcode.com/u/SB_378/",
  instagram: "https://www.instagram.com/_swarnendub_/",
  resume: "https://drive.google.com/file/d/1Um7psC4mKZqrOdyzjEzDvMY7aUnILIDg/view?usp=sharing",
} as const;

/** A link is only rendered once it points somewhere real. */
export const isLive = (href: string) => href !== "#" && href !== "";
