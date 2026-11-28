import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4966 } from '../c49/c4966';
import { Component4967 } from '../c49/c4967';
import { Component4968 } from '../c49/c4968';

interface Item1655<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1655 { Compact, Expanded, Hidden }

export interface Component1655Props extends BaseProps {
  label?: string;
  initialMode?: Mode1655;
  children?: ReactNode;
}

function computeItems1655(seed: number, size: number): Item1655[] {
  const items: Item1655[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 475) % 997 });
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

export function Component1655({ id, depth, className, onSelect, label = 'Component 1655', initialMode = Mode1655.Compact }: Component1655Props) {
  const [mode, setMode] = useState<Mode1655>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1655(475, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1655.Compact ? Mode1655.Expanded : Mode1655.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1655.Hidden) return null;

  return (
    <section className={classNames('component-1655', className, mode === Mode1655.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1655.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4966 id={id + '-4966'} depth={depth + 1} onSelect={onSelect} />
        <Component4967 id={id + '-4967'} depth={depth + 1} onSelect={onSelect} />
        <Component4968 id={id + '-4968'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
