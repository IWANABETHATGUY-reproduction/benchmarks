import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4690 } from '../c46/c4690';
import { Component4691 } from '../c46/c4691';
import { Component4692 } from '../c46/c4692';

interface Item1563<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1563 { Compact, Expanded, Hidden }

export interface Component1563Props extends BaseProps {
  label?: string;
  initialMode?: Mode1563;
  children?: ReactNode;
}

function computeItems1563(seed: number, size: number): Item1563[] {
  const items: Item1563[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 293) % 997 });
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

export function Component1563({ id, depth, className, onSelect, label = 'Component 1563', initialMode = Mode1563.Compact }: Component1563Props) {
  const [mode, setMode] = useState<Mode1563>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1563(293, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1563.Compact ? Mode1563.Expanded : Mode1563.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1563.Hidden) return null;

  return (
    <section className={classNames('component-1563', className, mode === Mode1563.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1563.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4690 id={id + '-4690'} depth={depth + 1} onSelect={onSelect} />
        <Component4691 id={id + '-4691'} depth={depth + 1} onSelect={onSelect} />
        <Component4692 id={id + '-4692'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
