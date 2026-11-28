import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2692 } from '../c26/c2692';
import { Component2693 } from '../c26/c2693';
import { Component2694 } from '../c26/c2694';

interface Item897<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode897 { Compact, Expanded, Hidden }

export interface Component897Props extends BaseProps {
  label?: string;
  initialMode?: Mode897;
  children?: ReactNode;
}

function computeItems897(seed: number, size: number): Item897[] {
  const items: Item897[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 519) % 997 });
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

export function Component897({ id, depth, className, onSelect, label = 'Component 897', initialMode = Mode897.Compact }: Component897Props) {
  const [mode, setMode] = useState<Mode897>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems897(519, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode897.Compact ? Mode897.Expanded : Mode897.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode897.Hidden) return null;

  return (
    <section className={classNames('component-897', className, mode === Mode897.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode897.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2692 id={id + '-2692'} depth={depth + 1} onSelect={onSelect} />
        <Component2693 id={id + '-2693'} depth={depth + 1} onSelect={onSelect} />
        <Component2694 id={id + '-2694'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
