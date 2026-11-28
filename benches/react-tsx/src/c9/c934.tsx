import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2803 } from '../c28/c2803';
import { Component2804 } from '../c28/c2804';
import { Component2805 } from '../c28/c2805';

interface Item934<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode934 { Compact, Expanded, Hidden }

export interface Component934Props extends BaseProps {
  label?: string;
  initialMode?: Mode934;
  children?: ReactNode;
}

function computeItems934(seed: number, size: number): Item934[] {
  const items: Item934[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 517) % 997 });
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

export function Component934({ id, depth, className, onSelect, label = 'Component 934', initialMode = Mode934.Compact }: Component934Props) {
  const [mode, setMode] = useState<Mode934>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems934(517, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode934.Compact ? Mode934.Expanded : Mode934.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode934.Hidden) return null;

  return (
    <section className={classNames('component-934', className, mode === Mode934.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode934.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2803 id={id + '-2803'} depth={depth + 1} onSelect={onSelect} />
        <Component2804 id={id + '-2804'} depth={depth + 1} onSelect={onSelect} />
        <Component2805 id={id + '-2805'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
