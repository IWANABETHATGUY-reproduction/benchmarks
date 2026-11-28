import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3811 } from '../c38/c3811';
import { Component3812 } from '../c38/c3812';
import { Component3813 } from '../c38/c3813';

interface Item1270<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1270 { Compact, Expanded, Hidden }

export interface Component1270Props extends BaseProps {
  label?: string;
  initialMode?: Mode1270;
  children?: ReactNode;
}

function computeItems1270(seed: number, size: number): Item1270[] {
  const items: Item1270[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 981) % 997 });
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

export function Component1270({ id, depth, className, onSelect, label = 'Component 1270', initialMode = Mode1270.Compact }: Component1270Props) {
  const [mode, setMode] = useState<Mode1270>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1270(981, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1270.Compact ? Mode1270.Expanded : Mode1270.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1270.Hidden) return null;

  return (
    <section className={classNames('component-1270', className, mode === Mode1270.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1270.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3811 id={id + '-3811'} depth={depth + 1} onSelect={onSelect} />
        <Component3812 id={id + '-3812'} depth={depth + 1} onSelect={onSelect} />
        <Component3813 id={id + '-3813'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
