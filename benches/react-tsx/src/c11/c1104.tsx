import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3313 } from '../c33/c3313';
import { Component3314 } from '../c33/c3314';
import { Component3315 } from '../c33/c3315';

interface Item1104<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1104 { Compact, Expanded, Hidden }

export interface Component1104Props extends BaseProps {
  label?: string;
  initialMode?: Mode1104;
  children?: ReactNode;
}

function computeItems1104(seed: number, size: number): Item1104[] {
  const items: Item1104[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 817) % 997 });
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

export function Component1104({ id, depth, className, onSelect, label = 'Component 1104', initialMode = Mode1104.Compact }: Component1104Props) {
  const [mode, setMode] = useState<Mode1104>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1104(817, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1104.Compact ? Mode1104.Expanded : Mode1104.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1104.Hidden) return null;

  return (
    <section className={classNames('component-1104', className, mode === Mode1104.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1104.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3313 id={id + '-3313'} depth={depth + 1} onSelect={onSelect} />
        <Component3314 id={id + '-3314'} depth={depth + 1} onSelect={onSelect} />
        <Component3315 id={id + '-3315'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
