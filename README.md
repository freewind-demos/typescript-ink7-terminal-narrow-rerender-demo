# typescript-ink7-terminal-narrow-rerender-demo

## 简介

精准触发 Ink 7 **路径 E**：`stdout` **变窄**（`columns` 减小）→ `resized` handler → `log.clear()` + `onRender()`。

不是 `clearTerminal`，但 dynamic 整区擦掉重写；若重排后超屏可能连锁 A1-A4。

## 快速开始

```bash
pnpm install
pnpm start
```

用鼠标**把终端窗口拉窄**（columns 变小）。观察 UI 跳变；stderr 打印 `[E] terminal narrowed`。计数 `narrowEvents` 会 +1。

按 `q` 退出。

## 如何判断 Static 是否被刷新

1. **Command A 全选**或鼠标拖选绿色 STATIC 行，保持选区
2. 鼠标把终端窗口拉窄
3. **选区消失** → Static 被重写（变窄后 `onRender` 若连锁 `clearTerminal`，或 static 重输出）
4. **选区保留** → Static 未重写

**本 demo 预期**：仅变窄有时只擦 dynamic（选区可能仍消失，因整帧 reconcile）；若 Static 选区消失说明 Static 也被重画。拉宽通常不触发路径 E。

## 教程

Ink 仅在 **变窄** 时 proactive clear（防 wrap 重叠）；变宽不 clear。freewind 长 tool 输出 + 窄屏可能先 E 再 overflow。

## 注意事项

- 必须 TTY + 可 resize 的终端
- 拉宽不会触发 E
