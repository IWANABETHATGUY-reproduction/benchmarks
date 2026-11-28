import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component499 } from '../c4/c499';
import { Component500 } from '../c5/c500';
import { Component501 } from '../c5/c501';

interface Item166<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode166 { Compact, Expanded, Hidden }

export interface Component166Props extends BaseProps {
  label?: string;
  initialMode?: Mode166;
  children?: ReactNode;
}

function computeItems166(seed: number, size: number): Item166[] {
  const items: Item166[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 429) % 997 });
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

export function Component166({ id, depth, className, onSelect, label = 'Component 166', initialMode = Mode166.Compact }: Component166Props) {
  const [mode, setMode] = useState<Mode166>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems166(429, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode166.Compact ? Mode166.Expanded : Mode166.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode166.Hidden) return null;

  return (
    <section className={classNames('component-166', className, mode === Mode166.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode166.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component499 id={id + '-499'} depth={depth + 1} onSelect={onSelect} />
        <Component500 id={id + '-500'} depth={depth + 1} onSelect={onSelect} />
        <Component501 id={id + '-501'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
