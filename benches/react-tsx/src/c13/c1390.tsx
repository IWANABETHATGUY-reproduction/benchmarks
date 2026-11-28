import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4171 } from '../c41/c4171';
import { Component4172 } from '../c41/c4172';
import { Component4173 } from '../c41/c4173';

interface Item1390<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1390 { Compact, Expanded, Hidden }

export interface Component1390Props extends BaseProps {
  label?: string;
  initialMode?: Mode1390;
  children?: ReactNode;
}

function computeItems1390(seed: number, size: number): Item1390[] {
  const items: Item1390[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 769) % 997 });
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

export function Component1390({ id, depth, className, onSelect, label = 'Component 1390', initialMode = Mode1390.Compact }: Component1390Props) {
  const [mode, setMode] = useState<Mode1390>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1390(769, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1390.Compact ? Mode1390.Expanded : Mode1390.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1390.Hidden) return null;

  return (
    <section className={classNames('component-1390', className, mode === Mode1390.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1390.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4171 id={id + '-4171'} depth={depth + 1} onSelect={onSelect} />
        <Component4172 id={id + '-4172'} depth={depth + 1} onSelect={onSelect} />
        <Component4173 id={id + '-4173'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
