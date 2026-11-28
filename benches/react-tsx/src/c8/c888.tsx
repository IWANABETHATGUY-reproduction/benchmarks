import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2665 } from '../c26/c2665';
import { Component2666 } from '../c26/c2666';
import { Component2667 } from '../c26/c2667';

interface Item888<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode888 { Compact, Expanded, Hidden }

export interface Component888Props extends BaseProps {
  label?: string;
  initialMode?: Mode888;
  children?: ReactNode;
}

function computeItems888(seed: number, size: number): Item888[] {
  const items: Item888[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 975) % 997 });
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

export function Component888({ id, depth, className, onSelect, label = 'Component 888', initialMode = Mode888.Compact }: Component888Props) {
  const [mode, setMode] = useState<Mode888>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems888(975, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode888.Compact ? Mode888.Expanded : Mode888.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode888.Hidden) return null;

  return (
    <section className={classNames('component-888', className, mode === Mode888.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode888.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2665 id={id + '-2665'} depth={depth + 1} onSelect={onSelect} />
        <Component2666 id={id + '-2666'} depth={depth + 1} onSelect={onSelect} />
        <Component2667 id={id + '-2667'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
