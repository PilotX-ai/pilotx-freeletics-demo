let counter = 0;

export function newId(): string {
  return `${Date.now()}-${++counter}`;
}

export function isoNow(): string {
  return new Date().toISOString();
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
