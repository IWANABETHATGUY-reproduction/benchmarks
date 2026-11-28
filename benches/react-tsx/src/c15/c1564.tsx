import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4693 } from '../c46/c4693';
import { Component4694 } from '../c46/c4694';
import { Component4695 } from '../c46/c4695';

interface Item1564<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1564 { Compact, Expanded, Hidden }

export interface Component1564Props extends BaseProps {
  label?: string;
  initialMode?: Mode1564;
  children?: ReactNode;
}

function computeItems1564(seed: number, size: number): Item1564[] {
  const items: Item1564[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 450) % 997 });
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

export function Component1564({ id, depth, className, onSelect, label = 'Component 1564', initialMode = Mode1564.Compact }: Component1564Props) {
  const [mode, setMode] = useState<Mode1564>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1564(450, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1564.Compact ? Mode1564.Expanded : Mode1564.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1564.Hidden) return null;

  return (
    <section className={classNames('component-1564', className, mode === Mode1564.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1564.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4693 id={id + '-4693'} depth={depth + 1} onSelect={onSelect} />
        <Component4694 id={id + '-4694'} depth={depth + 1} onSelect={onSelect} />
        <Component4695 id={id + '-4695'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
