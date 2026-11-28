import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3988 } from '../c39/c3988';
import { Component3989 } from '../c39/c3989';
import { Component3990 } from '../c39/c3990';

interface Item1329<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1329 { Compact, Expanded, Hidden }

export interface Component1329Props extends BaseProps {
  label?: string;
  initialMode?: Mode1329;
  children?: ReactNode;
}

function computeItems1329(seed: number, size: number): Item1329[] {
  const items: Item1329[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 60) % 997 });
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

export function Component1329({ id, depth, className, onSelect, label = 'Component 1329', initialMode = Mode1329.Compact }: Component1329Props) {
  const [mode, setMode] = useState<Mode1329>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1329(60, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1329.Compact ? Mode1329.Expanded : Mode1329.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1329.Hidden) return null;

  return (
    <section className={classNames('component-1329', className, mode === Mode1329.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1329.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3988 id={id + '-3988'} depth={depth + 1} onSelect={onSelect} />
        <Component3989 id={id + '-3989'} depth={depth + 1} onSelect={onSelect} />
        <Component3990 id={id + '-3990'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
