import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2332 } from '../c23/c2332';
import { Component2333 } from '../c23/c2333';
import { Component2334 } from '../c23/c2334';

interface Item777<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode777 { Compact, Expanded, Hidden }

export interface Component777Props extends BaseProps {
  label?: string;
  initialMode?: Mode777;
  children?: ReactNode;
}

function computeItems777(seed: number, size: number): Item777[] {
  const items: Item777[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 744) % 997 });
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

export function Component777({ id, depth, className, onSelect, label = 'Component 777', initialMode = Mode777.Compact }: Component777Props) {
  const [mode, setMode] = useState<Mode777>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems777(744, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode777.Compact ? Mode777.Expanded : Mode777.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode777.Hidden) return null;

  return (
    <section className={classNames('component-777', className, mode === Mode777.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode777.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2332 id={id + '-2332'} depth={depth + 1} onSelect={onSelect} />
        <Component2333 id={id + '-2333'} depth={depth + 1} onSelect={onSelect} />
        <Component2334 id={id + '-2334'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
