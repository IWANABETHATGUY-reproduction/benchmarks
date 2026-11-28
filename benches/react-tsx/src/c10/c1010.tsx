import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3031 } from '../c30/c3031';
import { Component3032 } from '../c30/c3032';
import { Component3033 } from '../c30/c3033';

interface Item1010<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1010 { Compact, Expanded, Hidden }

export interface Component1010Props extends BaseProps {
  label?: string;
  initialMode?: Mode1010;
  children?: ReactNode;
}

function computeItems1010(seed: number, size: number): Item1010[] {
  const items: Item1010[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 747) % 997 });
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

export function Component1010({ id, depth, className, onSelect, label = 'Component 1010', initialMode = Mode1010.Compact }: Component1010Props) {
  const [mode, setMode] = useState<Mode1010>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1010(747, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1010.Compact ? Mode1010.Expanded : Mode1010.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1010.Hidden) return null;

  return (
    <section className={classNames('component-1010', className, mode === Mode1010.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1010.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3031 id={id + '-3031'} depth={depth + 1} onSelect={onSelect} />
        <Component3032 id={id + '-3032'} depth={depth + 1} onSelect={onSelect} />
        <Component3033 id={id + '-3033'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
