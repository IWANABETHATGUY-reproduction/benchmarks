import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3118 } from '../c31/c3118';
import { Component3119 } from '../c31/c3119';
import { Component3120 } from '../c31/c3120';

interface Item1039<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1039 { Compact, Expanded, Hidden }

export interface Component1039Props extends BaseProps {
  label?: string;
  initialMode?: Mode1039;
  children?: ReactNode;
}

function computeItems1039(seed: number, size: number): Item1039[] {
  const items: Item1039[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 649) % 997 });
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

export function Component1039({ id, depth, className, onSelect, label = 'Component 1039', initialMode = Mode1039.Compact }: Component1039Props) {
  const [mode, setMode] = useState<Mode1039>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1039(649, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1039.Compact ? Mode1039.Expanded : Mode1039.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1039.Hidden) return null;

  return (
    <section className={classNames('component-1039', className, mode === Mode1039.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1039.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3118 id={id + '-3118'} depth={depth + 1} onSelect={onSelect} />
        <Component3119 id={id + '-3119'} depth={depth + 1} onSelect={onSelect} />
        <Component3120 id={id + '-3120'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
