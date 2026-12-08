import { expect, inject, test } from "vitest";

test("um endereço que não existe retorna 404", async () => {
  const response = await fetch(`${inject("baseUrl")}/pagina-que-nao-existe`);

  expect(response.status).toBe(404);
});
