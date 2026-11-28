import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2392 } from '../c23/c2392';
import { Component2393 } from '../c23/c2393';
import { Component2394 } from '../c23/c2394';

interface Item797<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode797 { Compact, Expanded, Hidden }

export interface Component797Props extends BaseProps {
  label?: string;
  initialMode?: Mode797;
  children?: ReactNode;
}

function computeItems797(seed: number, size: number): Item797[] {
  const items: Item797[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 829) % 997 });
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

export function Component797({ id, depth, className, onSelect, label = 'Component 797', initialMode = Mode797.Compact }: Component797Props) {
  const [mode, setMode] = useState<Mode797>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems797(829, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode797.Compact ? Mode797.Expanded : Mode797.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode797.Hidden) return null;

  return (
    <section className={classNames('component-797', className, mode === Mode797.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode797.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2392 id={id + '-2392'} depth={depth + 1} onSelect={onSelect} />
        <Component2393 id={id + '-2393'} depth={depth + 1} onSelect={onSelect} />
        <Component2394 id={id + '-2394'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
