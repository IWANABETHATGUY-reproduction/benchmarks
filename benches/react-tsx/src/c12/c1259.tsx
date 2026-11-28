import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3778 } from '../c37/c3778';
import { Component3779 } from '../c37/c3779';
import { Component3780 } from '../c37/c3780';

interface Item1259<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1259 { Compact, Expanded, Hidden }

export interface Component1259Props extends BaseProps {
  label?: string;
  initialMode?: Mode1259;
  children?: ReactNode;
}

function computeItems1259(seed: number, size: number): Item1259[] {
  const items: Item1259[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 304) % 997 });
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

export function Component1259({ id, depth, className, onSelect, label = 'Component 1259', initialMode = Mode1259.Compact }: Component1259Props) {
  const [mode, setMode] = useState<Mode1259>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1259(304, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1259.Compact ? Mode1259.Expanded : Mode1259.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1259.Hidden) return null;

  return (
    <section className={classNames('component-1259', className, mode === Mode1259.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1259.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3778 id={id + '-3778'} depth={depth + 1} onSelect={onSelect} />
        <Component3779 id={id + '-3779'} depth={depth + 1} onSelect={onSelect} />
        <Component3780 id={id + '-3780'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
