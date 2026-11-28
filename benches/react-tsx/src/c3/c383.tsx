import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1150 } from '../c11/c1150';
import { Component1151 } from '../c11/c1151';
import { Component1152 } from '../c11/c1152';

interface Item383<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode383 { Compact, Expanded, Hidden }

export interface Component383Props extends BaseProps {
  label?: string;
  initialMode?: Mode383;
  children?: ReactNode;
}

function computeItems383(seed: number, size: number): Item383[] {
  const items: Item383[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 389) % 997 });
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

export function Component383({ id, depth, className, onSelect, label = 'Component 383', initialMode = Mode383.Compact }: Component383Props) {
  const [mode, setMode] = useState<Mode383>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems383(389, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode383.Compact ? Mode383.Expanded : Mode383.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode383.Hidden) return null;

  return (
    <section className={classNames('component-383', className, mode === Mode383.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode383.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1150 id={id + '-1150'} depth={depth + 1} onSelect={onSelect} />
        <Component1151 id={id + '-1151'} depth={depth + 1} onSelect={onSelect} />
        <Component1152 id={id + '-1152'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
