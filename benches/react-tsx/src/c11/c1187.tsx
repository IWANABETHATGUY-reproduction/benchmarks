import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3562 } from '../c35/c3562';
import { Component3563 } from '../c35/c3563';
import { Component3564 } from '../c35/c3564';

interface Item1187<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1187 { Compact, Expanded, Hidden }

export interface Component1187Props extends BaseProps {
  label?: string;
  initialMode?: Mode1187;
  children?: ReactNode;
}

function computeItems1187(seed: number, size: number): Item1187[] {
  const items: Item1187[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 740) % 997 });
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

export function Component1187({ id, depth, className, onSelect, label = 'Component 1187', initialMode = Mode1187.Compact }: Component1187Props) {
  const [mode, setMode] = useState<Mode1187>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1187(740, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1187.Compact ? Mode1187.Expanded : Mode1187.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1187.Hidden) return null;

  return (
    <section className={classNames('component-1187', className, mode === Mode1187.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1187.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3562 id={id + '-3562'} depth={depth + 1} onSelect={onSelect} />
        <Component3563 id={id + '-3563'} depth={depth + 1} onSelect={onSelect} />
        <Component3564 id={id + '-3564'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
