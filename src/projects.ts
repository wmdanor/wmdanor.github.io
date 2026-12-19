import WebSocketResults from "./components/projects/WebSocket.astro";
import EslintExample from "./components/projects/EslintPlugin.astro";
import BatchBenchmarks from "./components/projects/OpenTelemetry.astro";

export const projects = [
  {
    path: "/",
    group: "Projects",
    label: "WebSocket",
    title: "WebSocket from scratch",
    metadata: "Go · RFC 6455",
    description: "Implemented WebSocket client and server to learn the protocol and practise Go.",
    summary: "HTTP upgrade, framing, masking, fragmentation, ping/pong and connection closing. Go standard library only.",
    links: [
      ["Source", "https://github.com/wmdanor/websocket/tree/main/go"],
      ["RFC 6455", "https://datatracker.ietf.org/doc/html/rfc6455"],
      ["Client report", "https://websocket.wmdanor.com/autobahn/reports/clients/index.html"],
      ["Server report", "https://websocket.wmdanor.com/autobahn/reports/servers/index.html"],
    ],
    Details: WebSocketResults,
  },
  {
    path: "/eslint/",
    group: "Projects",
    label: "ESLint plugin",
    title: "ESLint Filename Consistency",
    metadata: "JavaScript · ESLint plugin",
    description: "ESLint rule to enforce naming conventions for files and folders.",
    summary: "Supports camelCase, PascalCase, kebab-case and snake_case. Multiple conventions allowed.",
    links: [
      ["Source", "https://github.com/wmdanor/eslint-plugin-filename-consistency"],
      ["npm", "https://www.npmjs.com/package/eslint-plugin-filename-consistency"],
      ["Rule options", "https://github.com/wmdanor/eslint-plugin-filename-consistency/blob/master/docs/rules/match.md"],
    ],
    Details: EslintExample,
  },
  {
    path: "/opentelemetry/",
    group: "Contributions",
    label: "OpenTelemetry Go",
    title: "OpenTelemetry Go",
    metadata: "Logs SDK · Merged 9 Apr 2025",
    description: "Optimised log batching in Go SDK.",
    summary: "BatchProcessor now checks exporter queue capacity before copying records. Added benchmark simulating 5 ms export delay.",
    links: [
      ["Issue #6382", "https://github.com/open-telemetry/opentelemetry-go/issues/6382"],
      ["PR #6569", "https://github.com/open-telemetry/opentelemetry-go/pull/6569"],
      ["Diff", "https://github.com/open-telemetry/opentelemetry-go/pull/6569/files"],
    ],
    Details: BatchBenchmarks,
  },
] as const;

export type Project = (typeof projects)[number];
