import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4009 } from '../c40/c4009';
import { Component4010 } from '../c40/c4010';
import { Component4011 } from '../c40/c4011';

interface Item1336<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1336 { Compact, Expanded, Hidden }

export interface Component1336Props extends BaseProps {
  label?: string;
  initialMode?: Mode1336;
  children?: ReactNode;
}

function computeItems1336(seed: number, size: number): Item1336[] {
  const items: Item1336[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 872) % 997 });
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

export function Component1336({ id, depth, className, onSelect, label = 'Component 1336', initialMode = Mode1336.Compact }: Component1336Props) {
  const [mode, setMode] = useState<Mode1336>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1336(872, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1336.Compact ? Mode1336.Expanded : Mode1336.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1336.Hidden) return null;

  return (
    <section className={classNames('component-1336', className, mode === Mode1336.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1336.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4009 id={id + '-4009'} depth={depth + 1} onSelect={onSelect} />
        <Component4010 id={id + '-4010'} depth={depth + 1} onSelect={onSelect} />
        <Component4011 id={id + '-4011'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
