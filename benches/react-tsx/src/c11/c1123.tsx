import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3370 } from '../c33/c3370';
import { Component3371 } from '../c33/c3371';
import { Component3372 } from '../c33/c3372';

interface Item1123<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1123 { Compact, Expanded, Hidden }

export interface Component1123Props extends BaseProps {
  label?: string;
  initialMode?: Mode1123;
  children?: ReactNode;
}

function computeItems1123(seed: number, size: number): Item1123[] {
  const items: Item1123[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 890) % 997 });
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

export function Component1123({ id, depth, className, onSelect, label = 'Component 1123', initialMode = Mode1123.Compact }: Component1123Props) {
  const [mode, setMode] = useState<Mode1123>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1123(890, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1123.Compact ? Mode1123.Expanded : Mode1123.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1123.Hidden) return null;

  return (
    <section className={classNames('component-1123', className, mode === Mode1123.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1123.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3370 id={id + '-3370'} depth={depth + 1} onSelect={onSelect} />
        <Component3371 id={id + '-3371'} depth={depth + 1} onSelect={onSelect} />
        <Component3372 id={id + '-3372'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
