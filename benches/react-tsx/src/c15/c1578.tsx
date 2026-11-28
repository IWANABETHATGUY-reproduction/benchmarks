import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4735 } from '../c47/c4735';
import { Component4736 } from '../c47/c4736';
import { Component4737 } from '../c47/c4737';

interface Item1578<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1578 { Compact, Expanded, Hidden }

export interface Component1578Props extends BaseProps {
  label?: string;
  initialMode?: Mode1578;
  children?: ReactNode;
}

function computeItems1578(seed: number, size: number): Item1578[] {
  const items: Item1578[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 184) % 997 });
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

export function Component1578({ id, depth, className, onSelect, label = 'Component 1578', initialMode = Mode1578.Compact }: Component1578Props) {
  const [mode, setMode] = useState<Mode1578>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1578(184, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1578.Compact ? Mode1578.Expanded : Mode1578.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1578.Hidden) return null;

  return (
    <section className={classNames('component-1578', className, mode === Mode1578.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1578.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4735 id={id + '-4735'} depth={depth + 1} onSelect={onSelect} />
        <Component4736 id={id + '-4736'} depth={depth + 1} onSelect={onSelect} />
        <Component4737 id={id + '-4737'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
