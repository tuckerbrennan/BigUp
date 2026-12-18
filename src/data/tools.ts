import * as si from 'simple-icons';

export interface Tool { name: string; svg?: string; color?: string }

// Brand marks come from Simple Icons (CC0). Tools without a mark there show as a name badge.
const icon = (key: string) => {
  const i = (si as Record<string, { path: string; hex: string } | undefined>)[key];
  return i ? { svg: i.path, color: `#${i.hex}` } : {};
};

export const tool = (name: string, key?: string): Tool => ({ name, ...(key ? icon(key) : {}) });
