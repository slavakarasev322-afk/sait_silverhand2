import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(resolve(root, file), "utf8");
const failures = [];
const pass = (message) => console.log(`✓ ${message}`);
const fail = (message) => failures.push(message);

const html = read("index.html");
const css = `${read("styles/style.css")}\n${read("styles/responsive.css")}`;
const js = read("scripts/script.js");

// Структура проекта и локальные подключения.
for (const file of ["index.html", "styles/style.css", "styles/responsive.css", "scripts/script.js", "assets"]) {
  if (!existsSync(resolve(root, file))) fail(`Не найден обязательный элемент: ${file}`);
}
if (!failures.length) pass("Структура проекта на месте");

const localRefs = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((value) => !/^(?:https?:|mailto:|tel:|#|data:|\/\/)/i.test(value));
for (const ref of localRefs) {
  if (!existsSync(resolve(root, ref))) fail(`Не найден локальный ресурс: ${ref}`);
}
if (!failures.some((item) => item.startsWith("Не найден локальный ресурс"))) pass("Все локальные CSS/JS-ресурсы подключены");

// Уникальность ID и семантическая структура.
const ids = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail(`Повторяющиеся id: ${[...new Set(duplicates)].join(", ")}`);
else pass("ID элементов уникальны");
for (const tag of ["header", "main", "section", "footer"]) {
  if (!new RegExp(`<${tag}(?:\\s|>)`, "i").test(html)) fail(`Отсутствует семантический тег <${tag}>`);
}
if (!["header", "main", "section", "footer"].some((tag) => failures.includes(`Отсутствует семантический тег <${tag}>`))) pass("Семантические HTML5-теги присутствуют");
for (const id of ["biography", "story", "gallery", "legacy", "contact"]) {
  if (!ids.includes(id)) fail(`Не найден раздел #${id}`);
}
if (!["biography", "story", "gallery", "legacy", "contact"].some((id) => failures.includes(`Не найден раздел #${id}`))) pass("Все основные разделы сайта присутствуют");

// Базовые требования CSS.
if (!/--color-bg\s*:/.test(css) || !/--color-yellow\s*:/.test(css) || !/var\(--color-bg\)/.test(css)) fail("Не найдены CSS-переменные цветовой системы");
else pass("CSS Variables используются для дизайн-системы");
if (!/display:\s*grid/.test(css) || !/display:\s*flex/.test(css)) fail("Не найдены Grid и Flexbox");
else pass("В стилях используются CSS Grid и Flexbox");
if (!/@media\s*\(max-width:\s*768px\)/.test(css) || !/@media\s*\(max-width:\s*520px\)/.test(css)) fail("Не найдены мобильные контрольные точки");
else pass("Адаптивные media queries присутствуют");

// Основные интерактивные сценарии должны быть реализованы в JS.
for (const token of [".menu-toggle", ".mobile-menu", ".photo", ".lightbox", "#contact-form", "fetch(", "IntersectionObserver"]) {
  if (!js.includes(token)) fail(`В JavaScript отсутствует ожидаемая логика: ${token}`);
}
if (![".menu-toggle", ".mobile-menu", ".photo", ".lightbox", "#contact-form", "fetch(", "IntersectionObserver"].some((token) => failures.includes(`В JavaScript отсутствует ожидаемая логика: ${token}`))) pass("Ключевые JS-компоненты найдены");

const syntax = spawnSync(process.execPath, ["--check", resolve(root, "scripts/script.js")], { encoding: "utf8" });
if (syntax.status !== 0) fail(`Ошибка синтаксиса JavaScript: ${syntax.stderr || syntax.stdout}`);
else pass("JavaScript проходит node --check");

if (failures.length) {
  console.error("\nПРОВЕРКА НЕ ПРОЙДЕНА:");
  failures.forEach((message) => console.error(`✗ ${message}`));
  process.exitCode = 1;
} else {
  console.log("\nПРОВЕРКА ПРОЙДЕНА: статические проверки успешны.");
  console.log("Примечание: это не заменяет ручное тестирование в браузере и проверку реальной отправки Formspree.");
}
