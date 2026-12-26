import { expect, test } from "vitest";

import { locateDraw } from "../lib/draw-position";

const SERIES_TOTAL = 45;

test.each([
  { position: 0, expected: { kind: "serie", page: 1, index: 0 } },
  { position: 19, expected: { kind: "serie", page: 1, index: 19 } },
  { position: 20, expected: { kind: "serie", page: 2, index: 0 } },
  { position: 44, expected: { kind: "serie", page: 3, index: 4 } },
  { position: 45, expected: { kind: "filme", page: 1, index: 0 } },
  { position: 66, expected: { kind: "filme", page: 2, index: 1 } },
])(
  "position $position of 45 series followed by movies is $expected",
  ({ position, expected }) => {
    expect(locateDraw(position, SERIES_TOTAL)).toEqual(expected);
  },
);
