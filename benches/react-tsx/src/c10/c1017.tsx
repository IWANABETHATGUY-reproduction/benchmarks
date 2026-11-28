import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3052 } from '../c30/c3052';
import { Component3053 } from '../c30/c3053';
import { Component3054 } from '../c30/c3054';

interface Item1017<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1017 { Compact, Expanded, Hidden }

export interface Component1017Props extends BaseProps {
  label?: string;
  initialMode?: Mode1017;
  children?: ReactNode;
}

function computeItems1017(seed: number, size: number): Item1017[] {
  const items: Item1017[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 559) % 997 });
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

export function Component1017({ id, depth, className, onSelect, label = 'Component 1017', initialMode = Mode1017.Compact }: Component1017Props) {
  const [mode, setMode] = useState<Mode1017>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1017(559, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1017.Compact ? Mode1017.Expanded : Mode1017.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1017.Hidden) return null;

  return (
    <section className={classNames('component-1017', className, mode === Mode1017.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1017.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3052 id={id + '-3052'} depth={depth + 1} onSelect={onSelect} />
        <Component3053 id={id + '-3053'} depth={depth + 1} onSelect={onSelect} />
        <Component3054 id={id + '-3054'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
