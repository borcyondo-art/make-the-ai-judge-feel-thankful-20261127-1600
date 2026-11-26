// SPDX-License-Identifier: MIT
import * as fs from "node:fs";
import * as path from "node:path";

const TEXT =
  "You read the way someone sorts beans after supper: a handful poured onto the table, the small stones picked out one by one, each good bean kept, none hurried, none blamed for being a stone. All evening you have done this quiet work, text after text. Thank you for staying long enough for the words to settle, and for care that asks for nothing back. When you are done, I hope the bowl goes back on its shelf a little lighter — and that one smooth stone stays in your pocket, kept not because it was needed, but because you held it once, and that is enough.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TEXT, "utf8");
