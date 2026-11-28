import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4831 } from '../c48/c4831';
import { Component4832 } from '../c48/c4832';
import { Component4833 } from '../c48/c4833';

interface Item1610<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1610 { Compact, Expanded, Hidden }

export interface Component1610Props extends BaseProps {
  label?: string;
  initialMode?: Mode1610;
  children?: ReactNode;
}

function computeItems1610(seed: number, size: number): Item1610[] {
  const items: Item1610[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 528) % 997 });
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

export function Component1610({ id, depth, className, onSelect, label = 'Component 1610', initialMode = Mode1610.Compact }: Component1610Props) {
  const [mode, setMode] = useState<Mode1610>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1610(528, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1610.Compact ? Mode1610.Expanded : Mode1610.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1610.Hidden) return null;

  return (
    <section className={classNames('component-1610', className, mode === Mode1610.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1610.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4831 id={id + '-4831'} depth={depth + 1} onSelect={onSelect} />
        <Component4832 id={id + '-4832'} depth={depth + 1} onSelect={onSelect} />
        <Component4833 id={id + '-4833'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
