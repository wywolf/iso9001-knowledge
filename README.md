# ISO 质量管理体系 VitePress 知识库

本项目包含：

- ISO 9000《质量管理体系基础和术语》；
- ISO 9001《质量管理体系要求》；
- VitePress 本地全文搜索、左侧分类导航、右侧页面目录；
- 局域网预览和 Vercel 部署配置。

## 内容结构

```text
docs/
├── .vitepress/config.ts
├── index.md
├── iso9000/
│   ├── index.md
│   ├── chapter-02.md
│   └── terms-3-01.md ... terms-3-13.md
├── chapter-04.md ... chapter-10.md
└── appendix-a.md
```

ISO 9000 第 3 章已按 3.1～3.13 拆成 13 个页面，共识别 **138** 个术语条目。

## 本地运行

```bash
pnpm install
pnpm docs:dev
```

局域网访问：

```bash
pnpm docs:dev:lan
```

其他设备打开终端显示的 `Network` 地址。

## 构建

```bash
pnpm docs:build
pnpm docs:preview
```

## 部署到 Vercel

项目根目录已经包含 `vercel.json`。将项目推送到 GitHub 后，在 Vercel 导入仓库即可。构建参数为：

- Build Command：`pnpm docs:build`
- Output Directory：`docs/.vitepress/dist`

## 本次转换处理

- 将术语条目转换为 Markdown 标题，使目录、锚点和搜索结果能够准确定位；
- 将第 3 章按术语类别拆分为独立页面；
- 删除 XMind 节点坐标和不可见控制字符；
- 修正两个明显的结构编号：`3.136` → `3.13`、`5.5.12 战略` → `3.5.12 战略`；
- 未主动校对或改写正文中的其他错别字与标准原文表述。
