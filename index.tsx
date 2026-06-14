#!/usr/bin/env node
import { Box, Static, Text, render, useApp, useInput, useStdout } from "ink";
import { type FC, useEffect, useState } from "react";

// Ink 路径 E：stdout resize 且 columns 变窄 → log.clear + onRender
// 非 clearTerminal，但会整帧重画 dynamic；窄屏后可能连锁 A1-A4

const STATIC_MARKER = "▓▓▓ STATIC ▓▓▓ 拉窄终端时观察是否跳变（路径 E resize）";

const App: FC = () => {
  const { exit } = useApp();
  const { stdout } = useStdout();
  const columns = stdout?.columns ?? 80;
  const rows = stdout?.rows ?? 24;
  const [tick, setTick] = useState(0);
  const [lastColumns, setLastColumns] = useState(columns);
  const [narrowEvents, setNarrowEvents] = useState(0);

  useEffect(() => {
    if (columns >= lastColumns) {
      setLastColumns(columns);
      return;
    }

    process.stderr.write(`[E] terminal narrowed: ${lastColumns} → ${columns} columns (log.clear + onRender)\n`);
    setLastColumns(columns);
    setNarrowEvents((value) => value + 1);
  }, [columns, lastColumns]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((value) => value + 1);
    }, 500);

    return () => clearInterval(timer);
  }, []);

  useInput((input) => {
    if (input === "q") {
      exit();
    }
  });

  return (
    <Box flexDirection="column">
      <Static items={[STATIC_MARKER]}>
        {(item) => (
          <Text bold color="green">
            {item}
          </Text>
        )}
      </Static>

      <Box flexDirection="column" marginTop={1}>
        <Text bold>Ink E · resized（columns 变窄）</Text>
        <Text dimColor>
          cols={columns} rows={rows} | 请用鼠标把终端窗口拉窄 | narrowEvents={narrowEvents} | tick={tick} | q 退出
        </Text>
        <Text wrap="wrap">
          {"长行测试 wrap：".repeat(12)}Ink 在 columns 变窄时会 log.clear() 并重算 yoga 布局，Static 可能随 onRender 连锁闪烁。
        </Text>
        <Text>dynamic line 2</Text>
        <Text>dynamic line 3</Text>
      </Box>
    </Box>
  );
};

render(<App />);
