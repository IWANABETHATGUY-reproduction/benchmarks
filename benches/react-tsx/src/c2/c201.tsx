import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component604 } from '../c6/c604';
import { Component605 } from '../c6/c605';
import { Component606 } from '../c6/c606';

interface Item201<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode201 { Compact, Expanded, Hidden }

export interface Component201Props extends BaseProps {
  label?: string;
  initialMode?: Mode201;
  children?: ReactNode;
}

function computeItems201(seed: number, size: number): Item201[] {
  const items: Item201[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 112) % 997 });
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

export function Component201({ id, depth, className, onSelect, label = 'Component 201', initialMode = Mode201.Compact }: Component201Props) {
  const [mode, setMode] = useState<Mode201>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems201(112, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode201.Compact ? Mode201.Expanded : Mode201.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode201.Hidden) return null;

  return (
    <section className={classNames('component-201', className, mode === Mode201.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode201.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component604 id={id + '-604'} depth={depth + 1} onSelect={onSelect} />
        <Component605 id={id + '-605'} depth={depth + 1} onSelect={onSelect} />
        <Component606 id={id + '-606'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
