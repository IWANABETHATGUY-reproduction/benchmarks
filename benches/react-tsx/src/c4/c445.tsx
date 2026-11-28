import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1336 } from '../c13/c1336';
import { Component1337 } from '../c13/c1337';
import { Component1338 } from '../c13/c1338';

interface Item445<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode445 { Compact, Expanded, Hidden }

export interface Component445Props extends BaseProps {
  label?: string;
  initialMode?: Mode445;
  children?: ReactNode;
}

function computeItems445(seed: number, size: number): Item445[] {
  const items: Item445[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 220) % 997 });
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

export function Component445({ id, depth, className, onSelect, label = 'Component 445', initialMode = Mode445.Compact }: Component445Props) {
  const [mode, setMode] = useState<Mode445>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems445(220, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode445.Compact ? Mode445.Expanded : Mode445.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode445.Hidden) return null;

  return (
    <section className={classNames('component-445', className, mode === Mode445.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode445.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1336 id={id + '-1336'} depth={depth + 1} onSelect={onSelect} />
        <Component1337 id={id + '-1337'} depth={depth + 1} onSelect={onSelect} />
        <Component1338 id={id + '-1338'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
