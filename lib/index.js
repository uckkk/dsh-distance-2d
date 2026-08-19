import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "两点距离";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "distance",
    description: "二维平面两点距离。",
    parameters: {"x1":{"type":"number","required":true,"description":"x1"},"y1":{"type":"number","required":true,"description":"y1"},"x2":{"type":"number","required":true,"description":"x2"},"y2":{"type":"number","required":true,"description":"y2"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: Math.round(Math.hypot(a.x2 - a.x1, a.y2 - a.y1) * 1e4) / 1e4 }))(args),
  }));
}

export { apply, inject, name };
