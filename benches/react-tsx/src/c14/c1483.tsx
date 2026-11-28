import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4450 } from '../c44/c4450';
import { Component4451 } from '../c44/c4451';
import { Component4452 } from '../c44/c4452';

interface Item1483<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1483 { Compact, Expanded, Hidden }

export interface Component1483Props extends BaseProps {
  label?: string;
  initialMode?: Mode1483;
  children?: ReactNode;
}

function computeItems1483(seed: number, size: number): Item1483[] {
  const items: Item1483[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 605) % 997 });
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

export function Component1483({ id, depth, className, onSelect, label = 'Component 1483', initialMode = Mode1483.Compact }: Component1483Props) {
  const [mode, setMode] = useState<Mode1483>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1483(605, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1483.Compact ? Mode1483.Expanded : Mode1483.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1483.Hidden) return null;

  return (
    <section className={classNames('component-1483', className, mode === Mode1483.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1483.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4450 id={id + '-4450'} depth={depth + 1} onSelect={onSelect} />
        <Component4451 id={id + '-4451'} depth={depth + 1} onSelect={onSelect} />
        <Component4452 id={id + '-4452'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
