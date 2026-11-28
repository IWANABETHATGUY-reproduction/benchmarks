import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3640 } from '../c36/c3640';
import { Component3641 } from '../c36/c3641';
import { Component3642 } from '../c36/c3642';

interface Item1213<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1213 { Compact, Expanded, Hidden }

export interface Component1213Props extends BaseProps {
  label?: string;
  initialMode?: Mode1213;
  children?: ReactNode;
}

function computeItems1213(seed: number, size: number): Item1213[] {
  const items: Item1213[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 633) % 997 });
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

export function Component1213({ id, depth, className, onSelect, label = 'Component 1213', initialMode = Mode1213.Compact }: Component1213Props) {
  const [mode, setMode] = useState<Mode1213>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1213(633, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1213.Compact ? Mode1213.Expanded : Mode1213.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1213.Hidden) return null;

  return (
    <section className={classNames('component-1213', className, mode === Mode1213.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1213.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3640 id={id + '-3640'} depth={depth + 1} onSelect={onSelect} />
        <Component3641 id={id + '-3641'} depth={depth + 1} onSelect={onSelect} />
        <Component3642 id={id + '-3642'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
