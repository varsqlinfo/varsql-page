import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

import fs from "fs";
import path from "path";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "VarSQL",
  tagline: "The web SQL tool for your whole team",
  favicon: "img/favicon.ico",

  // Set the production url of your site here
  url: "https://varsql.com",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",
  // GitHub Pages: 주소 끝에 / 를 붙이지 않는다(canonical 주소와 실제 주소를 맞춘다)
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "varsqlinfo", // Usually your GitHub org/user name.
  projectName: "varsql-page", // Usually your repo name.

  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  plugins: [
    [
      require.resolve("docusaurus-lunr-search"),
      {
        //languages: ["en", "ko", "zh", "ja"], // language codes
        languages: ["en", "ko"], // language codes
        lunr: {
          // 한글을 처리하기 위한 옵션
          stopWords: [
            "의",
            "이",
            "가",
            "은",
            "는",
            "를",
            "에",
            "과",
            "와",
            "도",
          ], // 한글 불용어(stop words) 추가
        },
      },
    ],
    function myPlugin() {
      return {
        name: "add-cname-file",
        postBuild() {
          const cnameContent = "varsql.com"; // 여기에 원하는 도메인을 입력하세요
          const cnameFilePath = path.join(__dirname, "build", "CNAME");

          // CNAME 파일을 build 디렉토리에 작성
          fs.writeFileSync(cnameFilePath, cnameContent, "utf8");
        },
      };
    },
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  // 언어를 더하려면: locales 와 localeConfigs 에 넣고, i18n/<언어>/ 에 번역을 둔다.
  // 번역이 없는 문서는 기본 언어(영어)로 보인다. static/js/main.cusom.js 의 supportLanguage 에도 넣는다.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ko", "zh", "ja", "hi"],
    path: "i18n",
    localeConfigs: {
      en: { label: "English", htmlLang: "en-US", path: "en" },
      ko: { label: "한국어", htmlLang: "ko", path: "ko" },
      zh: { label: "中文", htmlLang: "zh-CN", path: "zh" },
      ja: { label: "日本語", htmlLang: "ja", path: "ja" },
      hi: { label: "हिन्दी", htmlLang: "hi-IN", path: "hi" },
    },
  },

  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          //routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
        },
        blog: false /*{
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
            copyright: `Copyright © ${new Date().getFullYear()} varsql, Inc.`,
            createFeedItems: async (params) => {
              const { blogPosts, defaultCreateFeedItems, ...rest } = params;
              return defaultCreateFeedItems({
                // keep only the 10 most recent blog posts in the feed
                blogPosts: blogPosts.filter((item, index) => index < 10),
                ...rest,
              });
            },
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // Useful options to enforce blogging best practices
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },*/,
        theme: {
          customCss: "./src/css/custom.css",
        },
        sitemap: {
          lastmod: "date",
          changefreq: "weekly",
          priority: 0.5,
          ignorePatterns: ["/tags/**", "/blog/**"],
          filename: "sitemap.xml",
          createSitemapItems: async (params) => {
            const { defaultCreateSitemapItems, ...rest } = params;
            const items = await defaultCreateSitemapItems(rest);
            return items.filter((item) => !item.url.includes("/page/"));
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/screens/workspace-light.png",
    // 제목 / 설명 / 주소(og, twitter)는 쪽마다 Docusaurus 가 넣는다. 여기에는 모든 쪽에 공통인 것만 둔다
    metadata: [
      {
        name: "keywords",
        content:
          "varsql, web sql tool, web sql client, sql editor, database tool, AI SQL, text to sql, ERD, execution plan, database compare, table specification, 웹 SQL 툴, 웹 DB 툴, SQL 편집기, 테이블 명세서",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:site_name", content: "VarSQL" },
    ],
    navbar: {
      title: "VarSQL",
      logo: {
        alt: "VarSQL",
        src: "img/logo.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Docs",
        },
        {
          to: "/docs/feature/app-summary",
          label: "Features",
          position: "left",
        },
        {
          to: "/docs/Installation/app-installation",
          label: "Install",
          position: "left",
        },
        {
          href: "https://github.com/varsqlinfo/varsql/releases",
          label: "Download",
          position: "right",
        },
        {
          href: "https://github.com/varsqlinfo/varsql",
          label: "GitHub",
          position: "right",
        },
        {
          type: "localeDropdown",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Introduction",
              to: "/docs/intro",
            },
            {
              label: "Installation",
              to: "/docs/Installation/app-installation",
            },
            {
              label: "Features",
              to: "/docs/feature/app-summary",
            },
            {
              label: "License",
              to: "/license",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Issues",
              href: "https://github.com/varsqlinfo/varsql/issues",
            },
            {
              label: "Stack Overflow",
              href: "https://stackoverflow.com/questions/tagged/varsql",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/varsqlinfo/varsql",
            },
            {
              label: "Releases",
              href: "https://github.com/varsqlinfo/varsql/releases",
            },
            {
              label: "Docker Hub",
              href: "https://hub.docker.com/r/varsql/app",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "YouTube",
              href: "https://www.youtube.com/@darainfo",
            },
          ],
        },
      ],
      copyright: `Copyright © 2020 ~ ${new Date().getFullYear()} VarSQL`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["bash", "java", "sql"],
    },
  } satisfies Preset.ThemeConfig,

  headTags: [
    {
      tagName: "script",
      attributes: {
        src: "/js/main.cusom.js",
      },
    },
  ],
};

export default config;
