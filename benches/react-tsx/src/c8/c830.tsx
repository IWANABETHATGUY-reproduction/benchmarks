import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2491 } from '../c24/c2491';
import { Component2492 } from '../c24/c2492';
import { Component2493 } from '../c24/c2493';

interface Item830<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode830 { Compact, Expanded, Hidden }

export interface Component830Props extends BaseProps {
  label?: string;
  initialMode?: Mode830;
  children?: ReactNode;
}

function computeItems830(seed: number, size: number): Item830[] {
  const items: Item830[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 788) % 997 });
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

export function Component830({ id, depth, className, onSelect, label = 'Component 830', initialMode = Mode830.Compact }: Component830Props) {
  const [mode, setMode] = useState<Mode830>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems830(788, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode830.Compact ? Mode830.Expanded : Mode830.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode830.Hidden) return null;

  return (
    <section className={classNames('component-830', className, mode === Mode830.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode830.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2491 id={id + '-2491'} depth={depth + 1} onSelect={onSelect} />
        <Component2492 id={id + '-2492'} depth={depth + 1} onSelect={onSelect} />
        <Component2493 id={id + '-2493'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
