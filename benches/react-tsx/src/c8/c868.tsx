import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2605 } from '../c26/c2605';
import { Component2606 } from '../c26/c2606';
import { Component2607 } from '../c26/c2607';

interface Item868<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode868 { Compact, Expanded, Hidden }

export interface Component868Props extends BaseProps {
  label?: string;
  initialMode?: Mode868;
  children?: ReactNode;
}

function computeItems868(seed: number, size: number): Item868[] {
  const items: Item868[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 672) % 997 });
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

export function Component868({ id, depth, className, onSelect, label = 'Component 868', initialMode = Mode868.Compact }: Component868Props) {
  const [mode, setMode] = useState<Mode868>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems868(672, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode868.Compact ? Mode868.Expanded : Mode868.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode868.Hidden) return null;

  return (
    <section className={classNames('component-868', className, mode === Mode868.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode868.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2605 id={id + '-2605'} depth={depth + 1} onSelect={onSelect} />
        <Component2606 id={id + '-2606'} depth={depth + 1} onSelect={onSelect} />
        <Component2607 id={id + '-2607'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
