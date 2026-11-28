import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4990 } from '../c49/c4990';
import { Component4991 } from '../c49/c4991';
import { Component4992 } from '../c49/c4992';

interface Item1663<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1663 { Compact, Expanded, Hidden }

export interface Component1663Props extends BaseProps {
  label?: string;
  initialMode?: Mode1663;
  children?: ReactNode;
}

function computeItems1663(seed: number, size: number): Item1663[] {
  const items: Item1663[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 844) % 997 });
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

export function Component1663({ id, depth, className, onSelect, label = 'Component 1663', initialMode = Mode1663.Compact }: Component1663Props) {
  const [mode, setMode] = useState<Mode1663>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1663(844, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1663.Compact ? Mode1663.Expanded : Mode1663.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1663.Hidden) return null;

  return (
    <section className={classNames('component-1663', className, mode === Mode1663.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1663.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4990 id={id + '-4990'} depth={depth + 1} onSelect={onSelect} />
        <Component4991 id={id + '-4991'} depth={depth + 1} onSelect={onSelect} />
        <Component4992 id={id + '-4992'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
