import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2233 } from '../c22/c2233';
import { Component2234 } from '../c22/c2234';
import { Component2235 } from '../c22/c2235';

interface Item744<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode744 { Compact, Expanded, Hidden }

export interface Component744Props extends BaseProps {
  label?: string;
  initialMode?: Mode744;
  children?: ReactNode;
}

function computeItems744(seed: number, size: number): Item744[] {
  const items: Item744[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 984) % 997 });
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

export function Component744({ id, depth, className, onSelect, label = 'Component 744', initialMode = Mode744.Compact }: Component744Props) {
  const [mode, setMode] = useState<Mode744>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems744(984, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode744.Compact ? Mode744.Expanded : Mode744.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode744.Hidden) return null;

  return (
    <section className={classNames('component-744', className, mode === Mode744.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode744.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2233 id={id + '-2233'} depth={depth + 1} onSelect={onSelect} />
        <Component2234 id={id + '-2234'} depth={depth + 1} onSelect={onSelect} />
        <Component2235 id={id + '-2235'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
