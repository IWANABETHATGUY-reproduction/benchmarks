import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component382 } from '../c3/c382';
import { Component383 } from '../c3/c383';
import { Component384 } from '../c3/c384';

interface Item127<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode127 { Compact, Expanded, Hidden }

export interface Component127Props extends BaseProps {
  label?: string;
  initialMode?: Mode127;
  children?: ReactNode;
}

function computeItems127(seed: number, size: number): Item127[] {
  const items: Item127[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 287) % 997 });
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

export function Component127({ id, depth, className, onSelect, label = 'Component 127', initialMode = Mode127.Compact }: Component127Props) {
  const [mode, setMode] = useState<Mode127>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems127(287, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode127.Compact ? Mode127.Expanded : Mode127.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode127.Hidden) return null;

  return (
    <section className={classNames('component-127', className, mode === Mode127.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode127.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component382 id={id + '-382'} depth={depth + 1} onSelect={onSelect} />
        <Component383 id={id + '-383'} depth={depth + 1} onSelect={onSelect} />
        <Component384 id={id + '-384'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
