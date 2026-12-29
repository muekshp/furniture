import { cpSync, rmSync, existsSync } from "node:fs";
if (!existsSync("out/index.html")) throw new Error("Next export not found");
rmSync("dist", { recursive: true, force: true });
cpSync("out", "dist", { recursive: true });
