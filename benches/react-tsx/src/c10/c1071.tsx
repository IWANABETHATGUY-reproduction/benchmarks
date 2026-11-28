import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3214 } from '../c32/c3214';
import { Component3215 } from '../c32/c3215';
import { Component3216 } from '../c32/c3216';

interface Item1071<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1071 { Compact, Expanded, Hidden }

export interface Component1071Props extends BaseProps {
  label?: string;
  initialMode?: Mode1071;
  children?: ReactNode;
}

function computeItems1071(seed: number, size: number): Item1071[] {
  const items: Item1071[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 218) % 997 });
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

export function Component1071({ id, depth, className, onSelect, label = 'Component 1071', initialMode = Mode1071.Compact }: Component1071Props) {
  const [mode, setMode] = useState<Mode1071>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1071(218, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1071.Compact ? Mode1071.Expanded : Mode1071.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1071.Hidden) return null;

  return (
    <section className={classNames('component-1071', className, mode === Mode1071.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1071.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3214 id={id + '-3214'} depth={depth + 1} onSelect={onSelect} />
        <Component3215 id={id + '-3215'} depth={depth + 1} onSelect={onSelect} />
        <Component3216 id={id + '-3216'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
