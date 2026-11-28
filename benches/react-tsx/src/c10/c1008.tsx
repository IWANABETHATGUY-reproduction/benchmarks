import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3025 } from '../c30/c3025';
import { Component3026 } from '../c30/c3026';
import { Component3027 } from '../c30/c3027';

interface Item1008<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1008 { Compact, Expanded, Hidden }

export interface Component1008Props extends BaseProps {
  label?: string;
  initialMode?: Mode1008;
  children?: ReactNode;
}

function computeItems1008(seed: number, size: number): Item1008[] {
  const items: Item1008[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 928) % 997 });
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

export function Component1008({ id, depth, className, onSelect, label = 'Component 1008', initialMode = Mode1008.Compact }: Component1008Props) {
  const [mode, setMode] = useState<Mode1008>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1008(928, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1008.Compact ? Mode1008.Expanded : Mode1008.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1008.Hidden) return null;

  return (
    <section className={classNames('component-1008', className, mode === Mode1008.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1008.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3025 id={id + '-3025'} depth={depth + 1} onSelect={onSelect} />
        <Component3026 id={id + '-3026'} depth={depth + 1} onSelect={onSelect} />
        <Component3027 id={id + '-3027'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
