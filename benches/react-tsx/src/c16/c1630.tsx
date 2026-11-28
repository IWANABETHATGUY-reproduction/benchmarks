import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4891 } from '../c48/c4891';
import { Component4892 } from '../c48/c4892';
import { Component4893 } from '../c48/c4893';

interface Item1630<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1630 { Compact, Expanded, Hidden }

export interface Component1630Props extends BaseProps {
  label?: string;
  initialMode?: Mode1630;
  children?: ReactNode;
}

function computeItems1630(seed: number, size: number): Item1630[] {
  const items: Item1630[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 501) % 997 });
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

export function Component1630({ id, depth, className, onSelect, label = 'Component 1630', initialMode = Mode1630.Compact }: Component1630Props) {
  const [mode, setMode] = useState<Mode1630>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1630(501, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1630.Compact ? Mode1630.Expanded : Mode1630.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1630.Hidden) return null;

  return (
    <section className={classNames('component-1630', className, mode === Mode1630.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1630.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4891 id={id + '-4891'} depth={depth + 1} onSelect={onSelect} />
        <Component4892 id={id + '-4892'} depth={depth + 1} onSelect={onSelect} />
        <Component4893 id={id + '-4893'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
