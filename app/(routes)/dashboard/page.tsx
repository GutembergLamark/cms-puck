import { getPages } from "../../../utils/lib/get-pages";
import ThemeProvider from "./ThemeProvider";

const pages = [
  { id: 1, title: "Home", slug: "/", updatedAt: "2025-08-20" },
  { id: 2, title: "Sobre Nós", slug: "/sobre", updatedAt: "2025-08-25" },
  { id: 3, title: "Contato", slug: "/contato", updatedAt: "2025-08-28" },
];

export default function Page() {
  const data = getPages();

  return (
    <ThemeProvider>
      {" "}
      <h2 className="text-2xl font-semibold mb-6">Páginas existentes</h2>{" "}
      <div className="grid gap-4">
        {" "}
        {pages.map((page) => (
          <div
            key={page.id}
            className="p-4 rounded-2xl shadow flex justify-between items-center border bg-[var(--card-bg)] border-[var(--card-border)]"
          >
            {" "}
            <div>
              {" "}
              <h3 className="text-lg font-bold">{page.title}</h3>{" "}
              <p className="text-sm opacity-80">URL: {page.slug}</p>{" "}
              <p className="text-xs opacity-60">
                Última atualização: {page.updatedAt}
              </p>{" "}
            </div>{" "}
            <div className="flex gap-2">
              {" "}
              <button
                className="px-4 py-2 rounded-lg shadow text-[var(--primary-text)]"
                style={{ background: "var(--primary)" }}
              >
                {" "}
                Editar{" "}
              </button>{" "}
              <button className="px-4 py-2 rounded-lg border border-[var(--card-border)]">
                {" "}
                Visualizar{" "}
              </button>{" "}
            </div>{" "}
          </div>
        ))}{" "}
      </div>{" "}
    </ThemeProvider>
  );
}
