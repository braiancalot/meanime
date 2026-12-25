import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET / returns 200 and shows the main heading", async () => {
  const response = await fetch(baseUrl);

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(
    /<h1[^>]*>Não sabe qual anime assistir\?<\/h1>/,
  );
});

test("GET on an unknown address returns 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

  expect(response.status).toBe(404);
});
