import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3304 } from '../c33/c3304';
import { Component3305 } from '../c33/c3305';
import { Component3306 } from '../c33/c3306';

interface Item1101<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1101 { Compact, Expanded, Hidden }

export interface Component1101Props extends BaseProps {
  label?: string;
  initialMode?: Mode1101;
  children?: ReactNode;
}

function computeItems1101(seed: number, size: number): Item1101[] {
  const items: Item1101[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 125) % 997 });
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

export function Component1101({ id, depth, className, onSelect, label = 'Component 1101', initialMode = Mode1101.Compact }: Component1101Props) {
  const [mode, setMode] = useState<Mode1101>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1101(125, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1101.Compact ? Mode1101.Expanded : Mode1101.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1101.Hidden) return null;

  return (
    <section className={classNames('component-1101', className, mode === Mode1101.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1101.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3304 id={id + '-3304'} depth={depth + 1} onSelect={onSelect} />
        <Component3305 id={id + '-3305'} depth={depth + 1} onSelect={onSelect} />
        <Component3306 id={id + '-3306'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
