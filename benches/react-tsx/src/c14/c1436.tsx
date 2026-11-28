import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4309 } from '../c43/c4309';
import { Component4310 } from '../c43/c4310';
import { Component4311 } from '../c43/c4311';

interface Item1436<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1436 { Compact, Expanded, Hidden }

export interface Component1436Props extends BaseProps {
  label?: string;
  initialMode?: Mode1436;
  children?: ReactNode;
}

function computeItems1436(seed: number, size: number): Item1436[] {
  const items: Item1436[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 584) % 997 });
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

export function Component1436({ id, depth, className, onSelect, label = 'Component 1436', initialMode = Mode1436.Compact }: Component1436Props) {
  const [mode, setMode] = useState<Mode1436>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1436(584, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1436.Compact ? Mode1436.Expanded : Mode1436.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1436.Hidden) return null;

  return (
    <section className={classNames('component-1436', className, mode === Mode1436.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1436.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4309 id={id + '-4309'} depth={depth + 1} onSelect={onSelect} />
        <Component4310 id={id + '-4310'} depth={depth + 1} onSelect={onSelect} />
        <Component4311 id={id + '-4311'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
