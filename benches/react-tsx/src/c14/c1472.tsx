import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4417 } from '../c44/c4417';
import { Component4418 } from '../c44/c4418';
import { Component4419 } from '../c44/c4419';

interface Item1472<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1472 { Compact, Expanded, Hidden }

export interface Component1472Props extends BaseProps {
  label?: string;
  initialMode?: Mode1472;
  children?: ReactNode;
}

function computeItems1472(seed: number, size: number): Item1472[] {
  const items: Item1472[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 550) % 997 });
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

export function Component1472({ id, depth, className, onSelect, label = 'Component 1472', initialMode = Mode1472.Compact }: Component1472Props) {
  const [mode, setMode] = useState<Mode1472>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1472(550, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1472.Compact ? Mode1472.Expanded : Mode1472.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1472.Hidden) return null;

  return (
    <section className={classNames('component-1472', className, mode === Mode1472.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1472.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4417 id={id + '-4417'} depth={depth + 1} onSelect={onSelect} />
        <Component4418 id={id + '-4418'} depth={depth + 1} onSelect={onSelect} />
        <Component4419 id={id + '-4419'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
