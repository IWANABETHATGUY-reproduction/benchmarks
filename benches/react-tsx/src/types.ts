export enum Status { Idle = 'idle', Loading = 'loading', Ready = 'ready', Error = 'error' }

export interface BaseProps {
  id: string;
  depth: number;
  className?: string;
  onSelect?: (id: string) => void;
}

export type Maybe<T> = T | null | undefined;

export function assertNever(x: never): never {
  throw new Error('Unexpected value: ' + x);
}

export function classNames(...names: Array<Maybe<string | false>>): string {
  return names.filter(Boolean).join(' ');
}
