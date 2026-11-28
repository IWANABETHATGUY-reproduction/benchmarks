import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component673 } from '../c6/c673';
import { Component674 } from '../c6/c674';
import { Component675 } from '../c6/c675';

interface Item224<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode224 { Compact, Expanded, Hidden }

export interface Component224Props extends BaseProps {
  label?: string;
  initialMode?: Mode224;
  children?: ReactNode;
}

function computeItems224(seed: number, size: number): Item224[] {
  const items: Item224[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 653) % 997 });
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

export function Component224({ id, depth, className, onSelect, label = 'Component 224', initialMode = Mode224.Compact }: Component224Props) {
  const [mode, setMode] = useState<Mode224>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems224(653, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode224.Compact ? Mode224.Expanded : Mode224.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode224.Hidden) return null;

  return (
    <section className={classNames('component-224', className, mode === Mode224.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode224.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component673 id={id + '-673'} depth={depth + 1} onSelect={onSelect} />
        <Component674 id={id + '-674'} depth={depth + 1} onSelect={onSelect} />
        <Component675 id={id + '-675'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
