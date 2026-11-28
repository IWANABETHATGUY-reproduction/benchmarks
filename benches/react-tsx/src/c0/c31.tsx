import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component94 } from './c94';
import { Component95 } from './c95';
import { Component96 } from './c96';

interface Item31<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode31 { Compact, Expanded, Hidden }

export interface Component31Props extends BaseProps {
  label?: string;
  initialMode?: Mode31;
  children?: ReactNode;
}

function computeItems31(seed: number, size: number): Item31[] {
  const items: Item31[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 192) % 997 });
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

export function Component31({ id, depth, className, onSelect, label = 'Component 31', initialMode = Mode31.Compact }: Component31Props) {
  const [mode, setMode] = useState<Mode31>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems31(192, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode31.Compact ? Mode31.Expanded : Mode31.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode31.Hidden) return null;

  return (
    <section className={classNames('component-31', className, mode === Mode31.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode31.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component94 id={id + '-94'} depth={depth + 1} onSelect={onSelect} />
        <Component95 id={id + '-95'} depth={depth + 1} onSelect={onSelect} />
        <Component96 id={id + '-96'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
