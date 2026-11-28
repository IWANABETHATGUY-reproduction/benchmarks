import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4153 } from '../c41/c4153';
import { Component4154 } from '../c41/c4154';
import { Component4155 } from '../c41/c4155';

interface Item1384<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1384 { Compact, Expanded, Hidden }

export interface Component1384Props extends BaseProps {
  label?: string;
  initialMode?: Mode1384;
  children?: ReactNode;
}

function computeItems1384(seed: number, size: number): Item1384[] {
  const items: Item1384[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 573) % 997 });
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

export function Component1384({ id, depth, className, onSelect, label = 'Component 1384', initialMode = Mode1384.Compact }: Component1384Props) {
  const [mode, setMode] = useState<Mode1384>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1384(573, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1384.Compact ? Mode1384.Expanded : Mode1384.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1384.Hidden) return null;

  return (
    <section className={classNames('component-1384', className, mode === Mode1384.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1384.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4153 id={id + '-4153'} depth={depth + 1} onSelect={onSelect} />
        <Component4154 id={id + '-4154'} depth={depth + 1} onSelect={onSelect} />
        <Component4155 id={id + '-4155'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
