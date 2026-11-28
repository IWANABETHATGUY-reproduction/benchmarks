import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4921 } from '../c49/c4921';
import { Component4922 } from '../c49/c4922';
import { Component4923 } from '../c49/c4923';

interface Item1640<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1640 { Compact, Expanded, Hidden }

export interface Component1640Props extends BaseProps {
  label?: string;
  initialMode?: Mode1640;
  children?: ReactNode;
}

function computeItems1640(seed: number, size: number): Item1640[] {
  const items: Item1640[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 519) % 997 });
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

export function Component1640({ id, depth, className, onSelect, label = 'Component 1640', initialMode = Mode1640.Compact }: Component1640Props) {
  const [mode, setMode] = useState<Mode1640>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1640(519, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1640.Compact ? Mode1640.Expanded : Mode1640.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1640.Hidden) return null;

  return (
    <section className={classNames('component-1640', className, mode === Mode1640.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1640.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4921 id={id + '-4921'} depth={depth + 1} onSelect={onSelect} />
        <Component4922 id={id + '-4922'} depth={depth + 1} onSelect={onSelect} />
        <Component4923 id={id + '-4923'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
