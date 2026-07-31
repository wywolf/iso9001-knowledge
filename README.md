# ISO 9001 VitePress 知识库

该项目由 XMind 导出的 Markdown 转换而成，已经完成：

- 按第 4～10 章和附录 A 拆分页面；
- 将条款编号转换为 Markdown 标题；
- 删除 XMind 节点坐标注释和章节子节点数量；
- 将“注”转换为引用块；
- 将“口诀”转换为 VitePress 提示块；
- 配置本地全文搜索、左侧导航和右侧目录。

## 本地运行

```bash
pnpm install
pnpm docs:dev
```

浏览器打开终端显示的本地地址，通常为：

```text
http://localhost:5173
```

## 构建

```bash
pnpm docs:build
pnpm docs:preview
```

构建结果位于 `docs/.vitepress/dist`。
