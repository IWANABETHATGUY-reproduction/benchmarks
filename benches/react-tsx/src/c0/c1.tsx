import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4 } from './c4';
import { Component5 } from './c5';
import { Component6 } from './c6';

interface Item1<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1 { Compact, Expanded, Hidden }

export interface Component1Props extends BaseProps {
  label?: string;
  initialMode?: Mode1;
  children?: ReactNode;
}

function computeItems1(seed: number, size: number): Item1[] {
  const items: Item1[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 2) % 997 });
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

export function Component1({ id, depth, className, onSelect, label = 'Component 1', initialMode = Mode1.Compact }: Component1Props) {
  const [mode, setMode] = useState<Mode1>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1(2, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1.Compact ? Mode1.Expanded : Mode1.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1.Hidden) return null;

  return (
    <section className={classNames('component-1', className, mode === Mode1.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4 id={id + '-4'} depth={depth + 1} onSelect={onSelect} />
        <Component5 id={id + '-5'} depth={depth + 1} onSelect={onSelect} />
        <Component6 id={id + '-6'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
