import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3262 } from '../c32/c3262';
import { Component3263 } from '../c32/c3263';
import { Component3264 } from '../c32/c3264';

interface Item1087<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1087 { Compact, Expanded, Hidden }

export interface Component1087Props extends BaseProps {
  label?: string;
  initialMode?: Mode1087;
  children?: ReactNode;
}

function computeItems1087(seed: number, size: number): Item1087[] {
  const items: Item1087[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 901) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component1087({ id, depth, className, onSelect, label = 'Component 1087', initialMode = Mode1087.Compact }: Component1087Props) {
  const [mode, setMode] = useState<Mode1087>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1087(901, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1087.Compact ? Mode1087.Expanded : Mode1087.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1087.Hidden) return null;

  return (
    <section className={classNames('component-1087', className, mode === Mode1087.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1087.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3262 id={id + '-3262'} depth={depth + 1} onSelect={onSelect} />
        <Component3263 id={id + '-3263'} depth={depth + 1} onSelect={onSelect} />
        <Component3264 id={id + '-3264'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
