import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4006 } from '../c40/c4006';
import { Component4007 } from '../c40/c4007';
import { Component4008 } from '../c40/c4008';

interface Item1335<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1335 { Compact, Expanded, Hidden }

export interface Component1335Props extends BaseProps {
  label?: string;
  initialMode?: Mode1335;
  children?: ReactNode;
}

function computeItems1335(seed: number, size: number): Item1335[] {
  const items: Item1335[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 641) % 997 });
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

export function Component1335({ id, depth, className, onSelect, label = 'Component 1335', initialMode = Mode1335.Compact }: Component1335Props) {
  const [mode, setMode] = useState<Mode1335>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1335(641, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1335.Compact ? Mode1335.Expanded : Mode1335.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1335.Hidden) return null;

  return (
    <section className={classNames('component-1335', className, mode === Mode1335.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1335.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4006 id={id + '-4006'} depth={depth + 1} onSelect={onSelect} />
        <Component4007 id={id + '-4007'} depth={depth + 1} onSelect={onSelect} />
        <Component4008 id={id + '-4008'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
