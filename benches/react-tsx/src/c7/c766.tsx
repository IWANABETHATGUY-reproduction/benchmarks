import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2299 } from '../c22/c2299';
import { Component2300 } from '../c23/c2300';
import { Component2301 } from '../c23/c2301';

interface Item766<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode766 { Compact, Expanded, Hidden }

export interface Component766Props extends BaseProps {
  label?: string;
  initialMode?: Mode766;
  children?: ReactNode;
}

function computeItems766(seed: number, size: number): Item766[] {
  const items: Item766[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 774) % 997 });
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

export function Component766({ id, depth, className, onSelect, label = 'Component 766', initialMode = Mode766.Compact }: Component766Props) {
  const [mode, setMode] = useState<Mode766>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems766(774, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode766.Compact ? Mode766.Expanded : Mode766.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode766.Hidden) return null;

  return (
    <section className={classNames('component-766', className, mode === Mode766.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode766.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2299 id={id + '-2299'} depth={depth + 1} onSelect={onSelect} />
        <Component2300 id={id + '-2300'} depth={depth + 1} onSelect={onSelect} />
        <Component2301 id={id + '-2301'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
