import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3616 } from '../c36/c3616';
import { Component3617 } from '../c36/c3617';
import { Component3618 } from '../c36/c3618';

interface Item1205<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1205 { Compact, Expanded, Hidden }

export interface Component1205Props extends BaseProps {
  label?: string;
  initialMode?: Mode1205;
  children?: ReactNode;
}

function computeItems1205(seed: number, size: number): Item1205[] {
  const items: Item1205[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 582) % 997 });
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

export function Component1205({ id, depth, className, onSelect, label = 'Component 1205', initialMode = Mode1205.Compact }: Component1205Props) {
  const [mode, setMode] = useState<Mode1205>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1205(582, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1205.Compact ? Mode1205.Expanded : Mode1205.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1205.Hidden) return null;

  return (
    <section className={classNames('component-1205', className, mode === Mode1205.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1205.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3616 id={id + '-3616'} depth={depth + 1} onSelect={onSelect} />
        <Component3617 id={id + '-3617'} depth={depth + 1} onSelect={onSelect} />
        <Component3618 id={id + '-3618'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
