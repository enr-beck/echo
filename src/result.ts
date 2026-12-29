/* The result of a solved room, as text to share. It gives away nothing about the solution. */
import type { Texts } from './lang/index.ts';

export interface Result {
  /* Number and name of the room */
  room: string;
  echoes: number;
  /* Of all attempts together */
  steps: number;
  tips: number;
}

export function resultText(texts: Texts, { room, echoes, steps, tips }: Result, link: string) {
  const signs = ['👻'.repeat(echoes), '💡'.repeat(tips)].filter(Boolean).join(' ');
  return [texts.result.text(room, echoes, steps, tips), signs, link].filter(Boolean).join('\n');
}

/* Opens the room for whoever gets the link. An address without https, as while developing, is of no use to
   anyone else. */
export const linkTo = (id: string) =>
  location.protocol === 'https:' ? `${location.href.replace(/[?#].*$/, '')}#${id}` : '';
