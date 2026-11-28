import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3895 } from '../c38/c3895';
import { Component3896 } from '../c38/c3896';
import { Component3897 } from '../c38/c3897';

interface Item1298<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1298 { Compact, Expanded, Hidden }

export interface Component1298Props extends BaseProps {
  label?: string;
  initialMode?: Mode1298;
  children?: ReactNode;
}

function computeItems1298(seed: number, size: number): Item1298[] {
  const items: Item1298[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 372) % 997 });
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

export function Component1298({ id, depth, className, onSelect, label = 'Component 1298', initialMode = Mode1298.Compact }: Component1298Props) {
  const [mode, setMode] = useState<Mode1298>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1298(372, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1298.Compact ? Mode1298.Expanded : Mode1298.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1298.Hidden) return null;

  return (
    <section className={classNames('component-1298', className, mode === Mode1298.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1298.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3895 id={id + '-3895'} depth={depth + 1} onSelect={onSelect} />
        <Component3896 id={id + '-3896'} depth={depth + 1} onSelect={onSelect} />
        <Component3897 id={id + '-3897'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
