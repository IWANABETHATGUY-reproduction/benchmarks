import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component991 } from '../c9/c991';
import { Component992 } from '../c9/c992';
import { Component993 } from '../c9/c993';

interface Item330<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode330 { Compact, Expanded, Hidden }

export interface Component330Props extends BaseProps {
  label?: string;
  initialMode?: Mode330;
  children?: ReactNode;
}

function computeItems330(seed: number, size: number): Item330[] {
  const items: Item330[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 644) % 997 });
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

export function Component330({ id, depth, className, onSelect, label = 'Component 330', initialMode = Mode330.Compact }: Component330Props) {
  const [mode, setMode] = useState<Mode330>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems330(644, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode330.Compact ? Mode330.Expanded : Mode330.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode330.Hidden) return null;

  return (
    <section className={classNames('component-330', className, mode === Mode330.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode330.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component991 id={id + '-991'} depth={depth + 1} onSelect={onSelect} />
        <Component992 id={id + '-992'} depth={depth + 1} onSelect={onSelect} />
        <Component993 id={id + '-993'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
