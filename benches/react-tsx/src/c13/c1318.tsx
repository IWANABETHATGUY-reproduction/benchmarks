import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3955 } from '../c39/c3955';
import { Component3956 } from '../c39/c3956';
import { Component3957 } from '../c39/c3957';

interface Item1318<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1318 { Compact, Expanded, Hidden }

export interface Component1318Props extends BaseProps {
  label?: string;
  initialMode?: Mode1318;
  children?: ReactNode;
}

function computeItems1318(seed: number, size: number): Item1318[] {
  const items: Item1318[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 647) % 997 });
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

export function Component1318({ id, depth, className, onSelect, label = 'Component 1318', initialMode = Mode1318.Compact }: Component1318Props) {
  const [mode, setMode] = useState<Mode1318>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1318(647, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1318.Compact ? Mode1318.Expanded : Mode1318.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1318.Hidden) return null;

  return (
    <section className={classNames('component-1318', className, mode === Mode1318.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1318.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3955 id={id + '-3955'} depth={depth + 1} onSelect={onSelect} />
        <Component3956 id={id + '-3956'} depth={depth + 1} onSelect={onSelect} />
        <Component3957 id={id + '-3957'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
