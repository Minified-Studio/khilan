/** Replace {name} placeholders. Dictionaries hold plain strings so they can cross the server/client boundary. */
export const fmt = (template: string, vars: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(vars[key] ?? ""));
