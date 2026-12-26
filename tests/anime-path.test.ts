import { expect, test } from "vitest";

import { buildAnimePath } from "../lib/anime-path";

test.each([
  { title: "Tokyo Ghoul", path: "/serie/7-tokyo-ghoul" },
  { title: "Coração de Ouro", path: "/serie/7-coracao-de-ouro" },
  { title: "Re:ZERO -Memory Snow-", path: "/serie/7-re-zero-memory-snow" },
  { title: "【OSHI NO KO】", path: "/serie/7-oshi-no-ko" },
  { title: "忘却の旋律", path: "/serie/7" },
])("the address of $title is $path", ({ title, path }) => {
  expect(buildAnimePath({ kind: "serie", id: "7", title })).toBe(path);
});
