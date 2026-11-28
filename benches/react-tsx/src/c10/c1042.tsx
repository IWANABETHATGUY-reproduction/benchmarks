import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3127 } from '../c31/c3127';
import { Component3128 } from '../c31/c3128';
import { Component3129 } from '../c31/c3129';

interface Item1042<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1042 { Compact, Expanded, Hidden }

export interface Component1042Props extends BaseProps {
  label?: string;
  initialMode?: Mode1042;
  children?: ReactNode;
}

function computeItems1042(seed: number, size: number): Item1042[] {
  const items: Item1042[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 899) % 997 });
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

export function Component1042({ id, depth, className, onSelect, label = 'Component 1042', initialMode = Mode1042.Compact }: Component1042Props) {
  const [mode, setMode] = useState<Mode1042>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1042(899, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1042.Compact ? Mode1042.Expanded : Mode1042.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1042.Hidden) return null;

  return (
    <section className={classNames('component-1042', className, mode === Mode1042.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1042.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3127 id={id + '-3127'} depth={depth + 1} onSelect={onSelect} />
        <Component3128 id={id + '-3128'} depth={depth + 1} onSelect={onSelect} />
        <Component3129 id={id + '-3129'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
