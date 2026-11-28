import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4321 } from '../c43/c4321';
import { Component4322 } from '../c43/c4322';
import { Component4323 } from '../c43/c4323';

interface Item1440<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1440 { Compact, Expanded, Hidden }

export interface Component1440Props extends BaseProps {
  label?: string;
  initialMode?: Mode1440;
  children?: ReactNode;
}

function computeItems1440(seed: number, size: number): Item1440[] {
  const items: Item1440[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 625) % 997 });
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

export function Component1440({ id, depth, className, onSelect, label = 'Component 1440', initialMode = Mode1440.Compact }: Component1440Props) {
  const [mode, setMode] = useState<Mode1440>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1440(625, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1440.Compact ? Mode1440.Expanded : Mode1440.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1440.Hidden) return null;

  return (
    <section className={classNames('component-1440', className, mode === Mode1440.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1440.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4321 id={id + '-4321'} depth={depth + 1} onSelect={onSelect} />
        <Component4322 id={id + '-4322'} depth={depth + 1} onSelect={onSelect} />
        <Component4323 id={id + '-4323'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
