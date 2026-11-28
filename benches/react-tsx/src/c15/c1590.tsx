import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4771 } from '../c47/c4771';
import { Component4772 } from '../c47/c4772';
import { Component4773 } from '../c47/c4773';

interface Item1590<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1590 { Compact, Expanded, Hidden }

export interface Component1590Props extends BaseProps {
  label?: string;
  initialMode?: Mode1590;
  children?: ReactNode;
}

function computeItems1590(seed: number, size: number): Item1590[] {
  const items: Item1590[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 367) % 997 });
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

export function Component1590({ id, depth, className, onSelect, label = 'Component 1590', initialMode = Mode1590.Compact }: Component1590Props) {
  const [mode, setMode] = useState<Mode1590>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1590(367, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1590.Compact ? Mode1590.Expanded : Mode1590.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1590.Hidden) return null;

  return (
    <section className={classNames('component-1590', className, mode === Mode1590.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1590.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4771 id={id + '-4771'} depth={depth + 1} onSelect={onSelect} />
        <Component4772 id={id + '-4772'} depth={depth + 1} onSelect={onSelect} />
        <Component4773 id={id + '-4773'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
