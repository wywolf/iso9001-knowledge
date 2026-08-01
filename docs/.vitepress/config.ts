import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",

  title: "ISO 质量管理体系知识库",

  description: "ISO 9000 基础和术语与 ISO 9001 质量管理体系要求可搜索知识库",

  cleanUrls: true,

  lastUpdated: true,

  themeConfig: {
    nav: [
      {
        text: "首页",
        link: "/",
      },
      {
        text: "ISO 9000",
        link: "/iso9000/",
      },
      {
        text: "ISO 9001",
        link: "/chapter-04",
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
              link: "/iso9000/",
            },
            {
              text: "第 2 章 基本概念与原则",
              link: "/iso9000/chapter-02",
            },
            {
              text: "第 3 章 术语和定义",
              collapsed: false,
              items: [
                {
                  text: "3.1 有关人员的术语",
                  link: "/iso9000/terms-3-01",
                },
                {
                  text: "3.2 有关组织的术语",
                  link: "/iso9000/terms-3-02",
                },
                {
                  text: "3.3 有关活动的术语",
                  link: "/iso9000/terms-3-03",
                },
                {
                  text: "3.4 有关过程的术语",
                  link: "/iso9000/terms-3-04",
                },
                {
                  text: "3.5 有关体系的术语",
                  link: "/iso9000/terms-3-05",
                },
                {
                  text: "3.6 有关要求的术语",
                  link: "/iso9000/terms-3-06",
                },
                {
                  text: "3.7 有关结果的术语",
                  link: "/iso9000/terms-3-07",
                },
                {
                  text: "3.8 有关数据、信息和文件的术语",
                  link: "/iso9000/terms-3-08",
                },
                {
                  text: "3.9 有关顾客的术语",
                  link: "/iso9000/terms-3-09",
                },
                {
                  text: "3.10 有关特性的术语",
                  link: "/iso9000/terms-3-10",
                },
                {
                  text: "3.11 有关确定的术语",
                  link: "/iso9000/terms-3-11",
                },
                {
                  text: "3.12 有关措施的术语",
                  link: "/iso9000/terms-3-12",
                },
                {
                  text: "3.13 有关审核的术语",
                  link: "/iso9000/terms-3-13",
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
              link: "/",
            },
            {
              text: "第 4 章 组织范围",
              link: "/chapter-04",
            },
            {
              text: "第 5 章 领导作用",
              link: "/chapter-05",
            },
            {
              text: "第 6 章 策划",
              link: "/chapter-06",
            },
            {
              text: "第 7 章 支持",
              link: "/chapter-07",
            },
            {
              text: "第 8 章 运行",
              link: "/chapter-08",
            },
            {
              text: "第 9 章 绩效评价",
              link: "/chapter-09",
            },
            {
              text: "第 10 章 改进",
              link: "/chapter-10",
            },
            {
              text: "附录 A",
              link: "/appendix-a",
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
