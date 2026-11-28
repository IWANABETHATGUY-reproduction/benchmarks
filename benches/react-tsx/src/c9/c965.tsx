import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2896 } from '../c28/c2896';
import { Component2897 } from '../c28/c2897';
import { Component2898 } from '../c28/c2898';

interface Item965<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode965 { Compact, Expanded, Hidden }

export interface Component965Props extends BaseProps {
  label?: string;
  initialMode?: Mode965;
  children?: ReactNode;
}

function computeItems965(seed: number, size: number): Item965[] {
  const items: Item965[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 893) % 997 });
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

export function Component965({ id, depth, className, onSelect, label = 'Component 965', initialMode = Mode965.Compact }: Component965Props) {
  const [mode, setMode] = useState<Mode965>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems965(893, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode965.Compact ? Mode965.Expanded : Mode965.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode965.Hidden) return null;

  return (
    <section className={classNames('component-965', className, mode === Mode965.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode965.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2896 id={id + '-2896'} depth={depth + 1} onSelect={onSelect} />
        <Component2897 id={id + '-2897'} depth={depth + 1} onSelect={onSelect} />
        <Component2898 id={id + '-2898'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
