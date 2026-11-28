import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4216 } from '../c42/c4216';
import { Component4217 } from '../c42/c4217';
import { Component4218 } from '../c42/c4218';

interface Item1405<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1405 { Compact, Expanded, Hidden }

export interface Component1405Props extends BaseProps {
  label?: string;
  initialMode?: Mode1405;
  children?: ReactNode;
}

function computeItems1405(seed: number, size: number): Item1405[] {
  const items: Item1405[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 685) % 997 });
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

export function Component1405({ id, depth, className, onSelect, label = 'Component 1405', initialMode = Mode1405.Compact }: Component1405Props) {
  const [mode, setMode] = useState<Mode1405>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1405(685, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1405.Compact ? Mode1405.Expanded : Mode1405.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1405.Hidden) return null;

  return (
    <section className={classNames('component-1405', className, mode === Mode1405.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1405.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4216 id={id + '-4216'} depth={depth + 1} onSelect={onSelect} />
        <Component4217 id={id + '-4217'} depth={depth + 1} onSelect={onSelect} />
        <Component4218 id={id + '-4218'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
