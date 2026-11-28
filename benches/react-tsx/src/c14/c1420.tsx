import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4261 } from '../c42/c4261';
import { Component4262 } from '../c42/c4262';
import { Component4263 } from '../c42/c4263';

interface Item1420<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1420 { Compact, Expanded, Hidden }

export interface Component1420Props extends BaseProps {
  label?: string;
  initialMode?: Mode1420;
  children?: ReactNode;
}

function computeItems1420(seed: number, size: number): Item1420[] {
  const items: Item1420[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 32) % 997 });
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

export function Component1420({ id, depth, className, onSelect, label = 'Component 1420', initialMode = Mode1420.Compact }: Component1420Props) {
  const [mode, setMode] = useState<Mode1420>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1420(32, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1420.Compact ? Mode1420.Expanded : Mode1420.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1420.Hidden) return null;

  return (
    <section className={classNames('component-1420', className, mode === Mode1420.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1420.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4261 id={id + '-4261'} depth={depth + 1} onSelect={onSelect} />
        <Component4262 id={id + '-4262'} depth={depth + 1} onSelect={onSelect} />
        <Component4263 id={id + '-4263'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
