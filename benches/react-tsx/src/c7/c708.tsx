import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2125 } from '../c21/c2125';
import { Component2126 } from '../c21/c2126';
import { Component2127 } from '../c21/c2127';

interface Item708<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode708 { Compact, Expanded, Hidden }

export interface Component708Props extends BaseProps {
  label?: string;
  initialMode?: Mode708;
  children?: ReactNode;
}

function computeItems708(seed: number, size: number): Item708[] {
  const items: Item708[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 49) % 997 });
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

export function Component708({ id, depth, className, onSelect, label = 'Component 708', initialMode = Mode708.Compact }: Component708Props) {
  const [mode, setMode] = useState<Mode708>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems708(49, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode708.Compact ? Mode708.Expanded : Mode708.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode708.Hidden) return null;

  return (
    <section className={classNames('component-708', className, mode === Mode708.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode708.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2125 id={id + '-2125'} depth={depth + 1} onSelect={onSelect} />
        <Component2126 id={id + '-2126'} depth={depth + 1} onSelect={onSelect} />
        <Component2127 id={id + '-2127'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
