import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4954 } from '../c49/c4954';
import { Component4955 } from '../c49/c4955';
import { Component4956 } from '../c49/c4956';

interface Item1651<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1651 { Compact, Expanded, Hidden }

export interface Component1651Props extends BaseProps {
  label?: string;
  initialMode?: Mode1651;
  children?: ReactNode;
}

function computeItems1651(seed: number, size: number): Item1651[] {
  const items: Item1651[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 74) % 997 });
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

export function Component1651({ id, depth, className, onSelect, label = 'Component 1651', initialMode = Mode1651.Compact }: Component1651Props) {
  const [mode, setMode] = useState<Mode1651>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1651(74, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1651.Compact ? Mode1651.Expanded : Mode1651.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1651.Hidden) return null;

  return (
    <section className={classNames('component-1651', className, mode === Mode1651.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1651.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4954 id={id + '-4954'} depth={depth + 1} onSelect={onSelect} />
        <Component4955 id={id + '-4955'} depth={depth + 1} onSelect={onSelect} />
        <Component4956 id={id + '-4956'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
