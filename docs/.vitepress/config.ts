import { defineConfig } from "vitepress";

// VitePress 站点级变量：用于全站语言、标题和默认描述。
const site = {
  lang: "zh-CN",
  title: "ISO 质量管理体系知识库",
  description: "ISO 9000 基础和术语与 ISO 9001 质量管理体系要求可搜索知识库",
} as const;

// 站内路由变量：集中维护 ISO 9000 与 ISO 9001 的入口和章节路径。
const routes = {
  home: "/",
  iso9000Home: "/iso9000/",
  iso9000Chapter02: "/iso9000/chapter-02",
  iso9000Terms301: "/iso9000/terms-3-01",
  iso9000Terms302: "/iso9000/terms-3-02",
  iso9000Terms303: "/iso9000/terms-3-03",
  iso9000Terms304: "/iso9000/terms-3-04",
  iso9000Terms305: "/iso9000/terms-3-05",
  iso9000Terms306: "/iso9000/terms-3-06",
  iso9000Terms307: "/iso9000/terms-3-07",
  iso9000Terms308: "/iso9000/terms-3-08",
  iso9000Terms309: "/iso9000/terms-3-09",
  iso9000Terms310: "/iso9000/terms-3-10",
  iso9000Terms311: "/iso9000/terms-3-11",
  iso9000Terms312: "/iso9000/terms-3-12",
  iso9000Terms313: "/iso9000/terms-3-13",
  iso9001Chapter04: "/chapter-04",
  iso9001Chapter05: "/chapter-05",
  iso9001Chapter06: "/chapter-06",
  iso9001Chapter07: "/chapter-07",
  iso9001Chapter08: "/chapter-08",
  iso9001Chapter09: "/chapter-09",
  iso9001Chapter10: "/chapter-10",
  iso9001AppendixA: "/appendix-a",
} as const;

export default defineConfig({
  lang: site.lang,

  title: site.title,

  description: site.description,

  cleanUrls: true,

  lastUpdated: true,

  themeConfig: {
    nav: [
      {
        text: "首页",
        link: routes.home,
      },
      {
        text: "ISO 9000",
        link: routes.iso9000Home,
      },
      {
        text: "ISO 9001",
        link: routes.iso9001Chapter04,
      },
    ],

    // 开启本地全文搜索
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索知识库",
            buttonAriaLabel: "搜索知识库",
          },
          modal: {
            noResultsText: "没有找到相关内容",
            resetButtonTitle: "清除搜索",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },

    // 页面右侧目录
    outline: {
      level: [2, 4],
      label: "本页目录",
    },

    // 左侧章节导航
    sidebar: {
      "/iso9000/": [
        {
          text: "ISO 9000 基础和术语",
          items: [
            {
              text: "ISO 9000 概览",
              link: routes.iso9000Home,
            },
            {
              text: "第 2 章 基本概念与原则",
              link: routes.iso9000Chapter02,
            },
            {
              text: "第 3 章 术语和定义",
              collapsed: false,
              items: [
                {
                  text: "3.1 有关人员的术语",
                  link: routes.iso9000Terms301,
                },
                {
                  text: "3.2 有关组织的术语",
                  link: routes.iso9000Terms302,
                },
                {
                  text: "3.3 有关活动的术语",
                  link: routes.iso9000Terms303,
                },
                {
                  text: "3.4 有关过程的术语",
                  link: routes.iso9000Terms304,
                },
                {
                  text: "3.5 有关体系的术语",
                  link: routes.iso9000Terms305,
                },
                {
                  text: "3.6 有关要求的术语",
                  link: routes.iso9000Terms306,
                },
                {
                  text: "3.7 有关结果的术语",
                  link: routes.iso9000Terms307,
                },
                {
                  text: "3.8 有关数据、信息和文件的术语",
                  link: routes.iso9000Terms308,
                },
                {
                  text: "3.9 有关顾客的术语",
                  link: routes.iso9000Terms309,
                },
                {
                  text: "3.10 有关特性的术语",
                  link: routes.iso9000Terms310,
                },
                {
                  text: "3.11 有关确定的术语",
                  link: routes.iso9000Terms311,
                },
                {
                  text: "3.12 有关措施的术语",
                  link: routes.iso9000Terms312,
                },
                {
                  text: "3.13 有关审核的术语",
                  link: routes.iso9000Terms313,
                },
              ],
            },
          ],
        },
      ],

      "/": [
        {
          text: "ISO 9001 质量管理体系要求",
          items: [
            {
              text: "知识库首页",
              link: routes.home,
            },
            {
              text: "第 4 章 组织范围",
              link: routes.iso9001Chapter04,
            },
            {
              text: "第 5 章 领导作用",
              link: routes.iso9001Chapter05,
            },
            {
              text: "第 6 章 策划",
              link: routes.iso9001Chapter06,
            },
            {
              text: "第 7 章 支持",
              link: routes.iso9001Chapter07,
            },
            {
              text: "第 8 章 运行",
              link: routes.iso9001Chapter08,
            },
            {
              text: "第 9 章 绩效评价",
              link: routes.iso9001Chapter09,
            },
            {
              text: "第 10 章 改进",
              link: routes.iso9001Chapter10,
            },
            {
              text: "附录 A",
              link: routes.iso9001AppendixA,
            },
          ],
        },
      ],
    },

    docFooter: {
      prev: "上一页",
      next: "下一页",
    },

    lastUpdated: {
      text: "最后更新",
    },

    returnToTopLabel: "返回顶部",
    sidebarMenuLabel: "目录",
    darkModeSwitchLabel: "主题",
  },
});
