import { expect, test } from "vitest";

import {
  findParentSeries,
  removeSubtitle,
  type SeriesResult,
} from "../lib/parent-series";

function series(id: number, name: string, original_name = name): SeriesResult {
  return { id, name, original_name, original_language: "ja", genre_ids: [16] };
}

test.each([
  { title: "One Piece: Saga de Alabasta", name: "One Piece" },
  { title: "One Piece Film: Red", name: "One Piece" },
  { title: "Naruto Shippuden O Filme: Laços", name: "Naruto Shippuden" },
  { title: "Fruits Basket -prelude-", name: "Fruits Basket" },
  { title: "Chainsaw Man – O Filme: Arco da Reze", name: "Chainsaw Man" },
  { title: "Code Geass-X", name: "Code Geass-X" },
  { title: "A Viagem de Chihiro", name: "A Viagem de Chihiro" },
])("the series name in $title is $name", ({ title, name }) => {
  expect(removeSubtitle(title)).toBe(name);
});

test("prefers the series with the exact name over an earlier result", () => {
  const movie = { title: "Naruto: O Laço", originalTitle: "疾風伝 絆" };
  const results = [
    series(1, "Naruto Shippuden", "疾風伝"),
    series(2, "NARUTO", "ナルト"),
  ];

  expect(findParentSeries(movie, results)?.id).toBe(2);
});

test("matches by the original name when the Portuguese names differ", () => {
  const movie = {
    title: "Kabaneri of the Iron Fortress: Life That Burns",
    originalTitle: "甲鉄城のカバネリ 総集編",
  };
  const results = [
    series(1, "Os Kabanes da Estação de Ferro", "甲鉄城のカバネリ"),
  ];

  expect(findParentSeries(movie, results)?.id).toBe(1);
});

test("finds nothing when the names only look alike", () => {
  const movie = {
    title: "Monster Girl Doctor: O Filme",
    originalTitle: "モンスター娘のお医者さん",
  };

  expect(
    findParentSeries(movie, [series(1, "Monster", "モンスター")]),
  ).toBeUndefined();
});
