import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component616 } from '../c6/c616';
import { Component617 } from '../c6/c617';
import { Component618 } from '../c6/c618';

interface Item205<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode205 { Compact, Expanded, Hidden }

export interface Component205Props extends BaseProps {
  label?: string;
  initialMode?: Mode205;
  children?: ReactNode;
}

function computeItems205(seed: number, size: number): Item205[] {
  const items: Item205[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 384) % 997 });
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

export function Component205({ id, depth, className, onSelect, label = 'Component 205', initialMode = Mode205.Compact }: Component205Props) {
  const [mode, setMode] = useState<Mode205>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems205(384, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode205.Compact ? Mode205.Expanded : Mode205.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode205.Hidden) return null;

  return (
    <section className={classNames('component-205', className, mode === Mode205.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode205.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component616 id={id + '-616'} depth={depth + 1} onSelect={onSelect} />
        <Component617 id={id + '-617'} depth={depth + 1} onSelect={onSelect} />
        <Component618 id={id + '-618'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
