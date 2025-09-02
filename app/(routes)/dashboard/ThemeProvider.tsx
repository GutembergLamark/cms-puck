"use client";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ background: "var(--bg)", color: "var(--text)" }}
      className="min-h-screen"
    >
      <header className="flex justify-between items-center p-4 border-b border-[var(--card-border)]">
        <h1 className="text-xl font-bold">📊 Dashboard Puck</h1>
      </header>

      <main className="p-6">{children}</main>
    </div>
  );
}
