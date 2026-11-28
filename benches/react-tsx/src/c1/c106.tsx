import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component319 } from '../c3/c319';
import { Component320 } from '../c3/c320';
import { Component321 } from '../c3/c321';

interface Item106<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode106 { Compact, Expanded, Hidden }

export interface Component106Props extends BaseProps {
  label?: string;
  initialMode?: Mode106;
  children?: ReactNode;
}

function computeItems106(seed: number, size: number): Item106[] {
  const items: Item106[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 252) % 997 });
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

export function Component106({ id, depth, className, onSelect, label = 'Component 106', initialMode = Mode106.Compact }: Component106Props) {
  const [mode, setMode] = useState<Mode106>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems106(252, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode106.Compact ? Mode106.Expanded : Mode106.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode106.Hidden) return null;

  return (
    <section className={classNames('component-106', className, mode === Mode106.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode106.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component319 id={id + '-319'} depth={depth + 1} onSelect={onSelect} />
        <Component320 id={id + '-320'} depth={depth + 1} onSelect={onSelect} />
        <Component321 id={id + '-321'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
