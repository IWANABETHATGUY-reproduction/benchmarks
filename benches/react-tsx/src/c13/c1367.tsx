import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4102 } from '../c41/c4102';
import { Component4103 } from '../c41/c4103';
import { Component4104 } from '../c41/c4104';

interface Item1367<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1367 { Compact, Expanded, Hidden }

export interface Component1367Props extends BaseProps {
  label?: string;
  initialMode?: Mode1367;
  children?: ReactNode;
}

function computeItems1367(seed: number, size: number): Item1367[] {
  const items: Item1367[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 902) % 997 });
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

export function Component1367({ id, depth, className, onSelect, label = 'Component 1367', initialMode = Mode1367.Compact }: Component1367Props) {
  const [mode, setMode] = useState<Mode1367>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1367(902, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1367.Compact ? Mode1367.Expanded : Mode1367.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1367.Hidden) return null;

  return (
    <section className={classNames('component-1367', className, mode === Mode1367.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1367.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4102 id={id + '-4102'} depth={depth + 1} onSelect={onSelect} />
        <Component4103 id={id + '-4103'} depth={depth + 1} onSelect={onSelect} />
        <Component4104 id={id + '-4104'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
