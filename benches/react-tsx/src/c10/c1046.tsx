import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3139 } from '../c31/c3139';
import { Component3140 } from '../c31/c3140';
import { Component3141 } from '../c31/c3141';

interface Item1046<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1046 { Compact, Expanded, Hidden }

export interface Component1046Props extends BaseProps {
  label?: string;
  initialMode?: Mode1046;
  children?: ReactNode;
}

function computeItems1046(seed: number, size: number): Item1046[] {
  const items: Item1046[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 696) % 997 });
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

export function Component1046({ id, depth, className, onSelect, label = 'Component 1046', initialMode = Mode1046.Compact }: Component1046Props) {
  const [mode, setMode] = useState<Mode1046>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1046(696, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1046.Compact ? Mode1046.Expanded : Mode1046.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1046.Hidden) return null;

  return (
    <section className={classNames('component-1046', className, mode === Mode1046.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1046.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3139 id={id + '-3139'} depth={depth + 1} onSelect={onSelect} />
        <Component3140 id={id + '-3140'} depth={depth + 1} onSelect={onSelect} />
        <Component3141 id={id + '-3141'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
