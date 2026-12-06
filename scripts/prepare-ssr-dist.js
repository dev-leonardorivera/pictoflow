import { rename } from "node:fs/promises";

await rename("dist/client/index.html", "dist/client-template.html");
