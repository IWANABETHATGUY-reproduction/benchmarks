import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4759 } from '../c47/c4759';
import { Component4760 } from '../c47/c4760';
import { Component4761 } from '../c47/c4761';

interface Item1586<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1586 { Compact, Expanded, Hidden }

export interface Component1586Props extends BaseProps {
  label?: string;
  initialMode?: Mode1586;
  children?: ReactNode;
}

function computeItems1586(seed: number, size: number): Item1586[] {
  const items: Item1586[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 87) % 997 });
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

export function Component1586({ id, depth, className, onSelect, label = 'Component 1586', initialMode = Mode1586.Compact }: Component1586Props) {
  const [mode, setMode] = useState<Mode1586>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1586(87, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1586.Compact ? Mode1586.Expanded : Mode1586.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1586.Hidden) return null;

  return (
    <section className={classNames('component-1586', className, mode === Mode1586.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1586.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4759 id={id + '-4759'} depth={depth + 1} onSelect={onSelect} />
        <Component4760 id={id + '-4760'} depth={depth + 1} onSelect={onSelect} />
        <Component4761 id={id + '-4761'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
