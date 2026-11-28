import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3913 } from '../c39/c3913';
import { Component3914 } from '../c39/c3914';
import { Component3915 } from '../c39/c3915';

interface Item1304<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1304 { Compact, Expanded, Hidden }

export interface Component1304Props extends BaseProps {
  label?: string;
  initialMode?: Mode1304;
  children?: ReactNode;
}

function computeItems1304(seed: number, size: number): Item1304[] {
  const items: Item1304[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 216) % 997 });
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

export function Component1304({ id, depth, className, onSelect, label = 'Component 1304', initialMode = Mode1304.Compact }: Component1304Props) {
  const [mode, setMode] = useState<Mode1304>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1304(216, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1304.Compact ? Mode1304.Expanded : Mode1304.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1304.Hidden) return null;

  return (
    <section className={classNames('component-1304', className, mode === Mode1304.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1304.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3913 id={id + '-3913'} depth={depth + 1} onSelect={onSelect} />
        <Component3914 id={id + '-3914'} depth={depth + 1} onSelect={onSelect} />
        <Component3915 id={id + '-3915'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
