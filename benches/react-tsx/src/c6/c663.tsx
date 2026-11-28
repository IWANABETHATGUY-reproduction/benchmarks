import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1990 } from '../c19/c1990';
import { Component1991 } from '../c19/c1991';
import { Component1992 } from '../c19/c1992';

interface Item663<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode663 { Compact, Expanded, Hidden }

export interface Component663Props extends BaseProps {
  label?: string;
  initialMode?: Mode663;
  children?: ReactNode;
}

function computeItems663(seed: number, size: number): Item663[] {
  const items: Item663[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 811) % 997 });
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

export function Component663({ id, depth, className, onSelect, label = 'Component 663', initialMode = Mode663.Compact }: Component663Props) {
  const [mode, setMode] = useState<Mode663>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems663(811, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode663.Compact ? Mode663.Expanded : Mode663.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode663.Hidden) return null;

  return (
    <section className={classNames('component-663', className, mode === Mode663.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode663.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1990 id={id + '-1990'} depth={depth + 1} onSelect={onSelect} />
        <Component1991 id={id + '-1991'} depth={depth + 1} onSelect={onSelect} />
        <Component1992 id={id + '-1992'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
