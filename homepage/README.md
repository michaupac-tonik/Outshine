# Homepage — outshine.com

Projekt nowej strony głównej Outshine (Tonik). Scope: wyłącznie HP + nowa nawigacja i stopka. Podstrony zostają bez zmian; każda musi być najwyżej 2 kliknięcia od HP.

## Punkt wyjścia

- Struktura HP: kierunek v3 (skrót dla klienta), najnowsza **v3.11** — gałąź `claude/struktura-hp-v3-009cf3`, commit `eee16fc`, plik `struktura-hp/v3.11/index.html`, mapa linków `struktura-hp/v3.11/link-map.md`.
- Inne kierunki: v1.9 (`claude/outshine-homepage-structure-83e5de`), v2.6 (`claude/struktura-hp-v2-46778e`).
- Figma: plik `cBs6xo3MRII3gPgxSA7AxX`; v3.11 — ramki `7418:50` (struktura) i `7418:1220` (sitemap i mapa linków).
- Materiały klienta (tylko do odczytu): `/Users/Tonik Mike/REPO/Outshine/klient/`.
- Communication Framework: Notion, „Outshine – Communication Framework”.

## Organizacja pracy

- **Sesja główna „Homepage”** (gałąź `claude/homepage-4e94f9`) koordynuje pracę, prowadzi `CHANGELOG.md` i uruchamia podsesje sekcji.
- **Podsesje sekcji** (Hero i kolejne) — każda we własnym worktree i na własnej gałęzi, odbitej od gałęzi Homepage (np. `homepage-hero`).
- Podsesje przysyłają sesji głównej linie do CHANGELOG. Sesja główna commituje CHANGELOG dopiero po zgodzie Michała.

## Wersjonowanie

- Każda iteracja to nowy folder: `homepage/hero/v1`, `homepage/hero/v1.1`, … — **nigdy nie nadpisujemy starszych wersji**.
- Każda wersja ma wpis w `CHANGELOG.md` (wersja | data | źródło/sesja, gałąź, commit | co się zmieniło).

## Zasady gita

- Commity lokalne, bez push.
- Nigdy nie commitujemy ani nie pushujemy na `main`; żadnych sekretów (`.env`, klucze API).
- Jeśli `homepage/` trafi do `.git/info/exclude`, commitujemy przez `git add -f`.
- Wersja finalna → przypomnienie o dodaniu na GitHub (gałąź `feat/…`, PR do `main`), dopiero po zatwierdzeniu Michała.
- Nic nie robimy na Vercel.

## Decyzje

- Reakcje ze spotkań to nie decyzje — nie skreślamy kierunków, czekamy na finalny feedback.
