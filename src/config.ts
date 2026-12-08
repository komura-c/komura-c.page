// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = "komura-c.page";
export const SITE_DESCRIPTION =
  "komura-c（Yuki Ishii）のプロフィール。Software Engineer。Web フロントエンド・音楽・音声に関心があり、Angular のコミュニティイベント「Startup Angular」を主催しています。作ったプロダクト、登壇、音楽を紹介しています。";
export const BLOG_SITE_URL = "https://blog.komura-c.page/";

// The person this site is about. The blog's structured data refers to the same @id, so search
// engines see the profile and the blog as one author.
export const PERSON_ID = "https://komura-c.page/#person";
export const PERSON = {
  name: "komura-c",
  alternateName: "Yuki Ishii",
  jobTitle: "Software Engineer",
  knowsAbout: ["Web Frontend", "音楽", "音声"],
  sameAs: [
    "https://github.com/komura-c",
    "https://twitter.com/komura_c",
    "https://zenn.dev/komura_c",
    "https://qiita.com/komura_c",
    "https://soundcloud.com/komura_c",
    "https://speakerdeck.com/komura_c",
    "https://connpass.com/user/komura-c/",
    BLOG_SITE_URL,
  ],
};
