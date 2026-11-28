import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1909 } from '../c19/c1909';
import { Component1910 } from '../c19/c1910';
import { Component1911 } from '../c19/c1911';

interface Item636<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode636 { Compact, Expanded, Hidden }

export interface Component636Props extends BaseProps {
  label?: string;
  initialMode?: Mode636;
  children?: ReactNode;
}

function computeItems636(seed: number, size: number): Item636[] {
  const items: Item636[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 752) % 997 });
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

export function Component636({ id, depth, className, onSelect, label = 'Component 636', initialMode = Mode636.Compact }: Component636Props) {
  const [mode, setMode] = useState<Mode636>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems636(752, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode636.Compact ? Mode636.Expanded : Mode636.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode636.Hidden) return null;

  return (
    <section className={classNames('component-636', className, mode === Mode636.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode636.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1909 id={id + '-1909'} depth={depth + 1} onSelect={onSelect} />
        <Component1910 id={id + '-1910'} depth={depth + 1} onSelect={onSelect} />
        <Component1911 id={id + '-1911'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
