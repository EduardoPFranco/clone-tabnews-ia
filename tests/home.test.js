import { expect, inject, test } from "vitest";

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const response = await fetch(inject("baseUrl"));
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toContain("Em Construção");
});
