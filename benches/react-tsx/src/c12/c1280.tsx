import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3841 } from '../c38/c3841';
import { Component3842 } from '../c38/c3842';
import { Component3843 } from '../c38/c3843';

interface Item1280<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1280 { Compact, Expanded, Hidden }

export interface Component1280Props extends BaseProps {
  label?: string;
  initialMode?: Mode1280;
  children?: ReactNode;
}

function computeItems1280(seed: number, size: number): Item1280[] {
  const items: Item1280[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 691) % 997 });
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

export function Component1280({ id, depth, className, onSelect, label = 'Component 1280', initialMode = Mode1280.Compact }: Component1280Props) {
  const [mode, setMode] = useState<Mode1280>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1280(691, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1280.Compact ? Mode1280.Expanded : Mode1280.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1280.Hidden) return null;

  return (
    <section className={classNames('component-1280', className, mode === Mode1280.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1280.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3841 id={id + '-3841'} depth={depth + 1} onSelect={onSelect} />
        <Component3842 id={id + '-3842'} depth={depth + 1} onSelect={onSelect} />
        <Component3843 id={id + '-3843'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
