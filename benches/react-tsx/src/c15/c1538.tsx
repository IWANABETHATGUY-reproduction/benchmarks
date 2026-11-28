import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4615 } from '../c46/c4615';
import { Component4616 } from '../c46/c4616';
import { Component4617 } from '../c46/c4617';

interface Item1538<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1538 { Compact, Expanded, Hidden }

export interface Component1538Props extends BaseProps {
  label?: string;
  initialMode?: Mode1538;
  children?: ReactNode;
}

function computeItems1538(seed: number, size: number): Item1538[] {
  const items: Item1538[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 541) % 997 });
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

export function Component1538({ id, depth, className, onSelect, label = 'Component 1538', initialMode = Mode1538.Compact }: Component1538Props) {
  const [mode, setMode] = useState<Mode1538>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1538(541, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1538.Compact ? Mode1538.Expanded : Mode1538.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1538.Hidden) return null;

  return (
    <section className={classNames('component-1538', className, mode === Mode1538.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1538.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4615 id={id + '-4615'} depth={depth + 1} onSelect={onSelect} />
        <Component4616 id={id + '-4616'} depth={depth + 1} onSelect={onSelect} />
        <Component4617 id={id + '-4617'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
