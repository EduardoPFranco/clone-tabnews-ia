import { Suspense } from "react";
import Confetti from "./confetti";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    const totalRows = response.headers.get("x-pagination-total-rows");

    return response.ok && totalRows ? Number(totalRows) : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return (
    <p>
      {totalContents === null
        ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
        : `Total de conteúdos publicados no TabNews: ${totalContents.toLocaleString("pt-BR")}`}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense fallback={<p>Carregando o total de conteúdos...</p>}>
        <TotalContents />
      </Suspense>
      <a className="button" href="https://www.tabnews.com.br">
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
