/**
 * Открива думи, смесващи кирилица и латиница в едно и също "токен" —
 * симптом на частична транслитерация от AI (напр. „Мат Дinnaman").
 */
export function warnMixedScript(label: string, text: string): void {
  // Strip JSON escape sequences (\n \r \t \\ \") before tokenizing so the
  // Latin letter 'n' in "\n" doesn't glue to the next Cyrillic word.
  const clean  = text.replace(/\\[nrtbf\\"]/g, ' ')
  // Match letter-only sequences; hyphens are split so "NPC-та" is not flagged.
  const tokens = clean.match(/[a-zA-Zа-яА-ЯёЁ]+/gu) ?? []
  const mixed  = tokens.filter(w => /[а-яА-ЯёЁ]/u.test(w) && /[a-zA-Z]/.test(w))
  if (mixed.length > 0) {
    console.warn(`⚠️  Смесена азбука в ${label}: ${mixed.join(', ')}`)
  }
}
