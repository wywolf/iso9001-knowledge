import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",

  title: "ISO 9001 知识库",

  description: "质量管理体系要求 ISO 9001 可搜索知识库",

  cleanUrls: true,

  themeConfig: {
    // 开启本地全文搜索
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索条款",
            buttonAriaLabel: "搜索条款",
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
    sidebar: [
      {
        text: "质量管理体系要求",
        items: [
          {
            text: "首页",
            link: "/",
          },
          {
            text: "第4章 组织环境",
            link: "/chapter-04",
          },
          {
            text: "第5章 领导作用",
            link: "/chapter-05",
          },
          {
            text: "第6章 策划",
            link: "/chapter-06",
          },
          {
            text: "第7章 支持",
            link: "/chapter-07",
          },
          {
            text: "第8章 运行",
            link: "/chapter-08",
          },
          {
            text: "第9章 绩效评价",
            link: "/chapter-09",
          },
          {
            text: "第10章 改进",
            link: "/chapter-10",
          },
        ],
      },
    ],

    nav: [
      {
        text: "首页",
        link: "/",
      },
      {
        text: "开始学习",
        link: "/chapter-04",
      },
    ],

    docFooter: {
      prev: "上一章",
      next: "下一章",
    },

    lastUpdated: {
      text: "最后更新",
    },
  },
});