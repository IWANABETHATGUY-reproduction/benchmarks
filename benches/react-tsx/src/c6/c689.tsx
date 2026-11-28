import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2068 } from '../c20/c2068';
import { Component2069 } from '../c20/c2069';
import { Component2070 } from '../c20/c2070';

interface Item689<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode689 { Compact, Expanded, Hidden }

export interface Component689Props extends BaseProps {
  label?: string;
  initialMode?: Mode689;
  children?: ReactNode;
}

function computeItems689(seed: number, size: number): Item689[] {
  const items: Item689[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 859) % 997 });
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

export function Component689({ id, depth, className, onSelect, label = 'Component 689', initialMode = Mode689.Compact }: Component689Props) {
  const [mode, setMode] = useState<Mode689>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems689(859, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode689.Compact ? Mode689.Expanded : Mode689.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode689.Hidden) return null;

  return (
    <section className={classNames('component-689', className, mode === Mode689.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode689.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2068 id={id + '-2068'} depth={depth + 1} onSelect={onSelect} />
        <Component2069 id={id + '-2069'} depth={depth + 1} onSelect={onSelect} />
        <Component2070 id={id + '-2070'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
