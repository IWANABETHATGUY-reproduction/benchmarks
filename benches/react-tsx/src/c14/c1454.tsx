import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4363 } from '../c43/c4363';
import { Component4364 } from '../c43/c4364';
import { Component4365 } from '../c43/c4365';

interface Item1454<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1454 { Compact, Expanded, Hidden }

export interface Component1454Props extends BaseProps {
  label?: string;
  initialMode?: Mode1454;
  children?: ReactNode;
}

function computeItems1454(seed: number, size: number): Item1454[] {
  const items: Item1454[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 201) % 997 });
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

export function Component1454({ id, depth, className, onSelect, label = 'Component 1454', initialMode = Mode1454.Compact }: Component1454Props) {
  const [mode, setMode] = useState<Mode1454>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1454(201, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1454.Compact ? Mode1454.Expanded : Mode1454.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1454.Hidden) return null;

  return (
    <section className={classNames('component-1454', className, mode === Mode1454.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1454.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4363 id={id + '-4363'} depth={depth + 1} onSelect={onSelect} />
        <Component4364 id={id + '-4364'} depth={depth + 1} onSelect={onSelect} />
        <Component4365 id={id + '-4365'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
