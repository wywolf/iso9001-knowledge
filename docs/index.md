---
# VitePress 首页布局：使用内置 home 布局渲染 hero、actions、features。
layout: home

# 页面级标题和描述：用于浏览器标题、搜索摘要和 SEO 元信息。
title: ISO 质量管理体系知识库
description: ISO 9000 基础和术语与 ISO 9001 质量管理体系要求

# hero：VitePress 首页首屏区域配置。
hero:
  # name：首屏主标题的强调文本。
  name: ISO 质量管理体系知识库
  # text：主标题下方的补充标题。
  text: ISO 9000 + ISO 9001
  # tagline：首屏说明文案。
  tagline: 将 XMind 内容整理为可搜索、可导航、可持续维护的学习页面
  # actions：首页入口按钮；link 使用站内路由路径。
  actions:
    # ISO 9000 入口：基础、原则和术语。
    - theme: brand
      text: 学习 ISO 9000
      link: /iso9000/
    # ISO 9001 入口：质量管理体系要求条款。
    - theme: alt
      text: 学习 ISO 9001
      link: /chapter-04

# features：首页功能卡片，展示知识库覆盖范围和主要能力。
features:
  - title: ISO 9000 基础和术语
    details: 基本概念、七项质量管理原则和分类术语定义。
  - title: ISO 9001 体系要求
    details: 按第 4 章至第 10 章及附录 A 分页整理。
  - title: 全站搜索
    details: 搜索条款编号、中英文术语、定义、要求、注释和记忆口诀。
  - title: 自动目录
    details: 根据章节和条款生成目录、锚点及前后页导航。
---

## 使用说明

- 查询概念和术语：进入 [ISO 9000](/iso9000/)；
- 学习体系要求：进入 [ISO 9001](/chapter-04)；
- 查询“成文信息”“风险”“验证”“确认”等内容：使用顶部搜索框进行全站搜索。
