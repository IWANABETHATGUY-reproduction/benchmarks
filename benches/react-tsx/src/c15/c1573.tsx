import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4720 } from '../c47/c4720';
import { Component4721 } from '../c47/c4721';
import { Component4722 } from '../c47/c4722';

interface Item1573<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1573 { Compact, Expanded, Hidden }

export interface Component1573Props extends BaseProps {
  label?: string;
  initialMode?: Mode1573;
  children?: ReactNode;
}

function computeItems1573(seed: number, size: number): Item1573[] {
  const items: Item1573[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 493) % 997 });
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

export function Component1573({ id, depth, className, onSelect, label = 'Component 1573', initialMode = Mode1573.Compact }: Component1573Props) {
  const [mode, setMode] = useState<Mode1573>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1573(493, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1573.Compact ? Mode1573.Expanded : Mode1573.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1573.Hidden) return null;

  return (
    <section className={classNames('component-1573', className, mode === Mode1573.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1573.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4720 id={id + '-4720'} depth={depth + 1} onSelect={onSelect} />
        <Component4721 id={id + '-4721'} depth={depth + 1} onSelect={onSelect} />
        <Component4722 id={id + '-4722'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
