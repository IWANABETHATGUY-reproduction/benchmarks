import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component703 } from '../c7/c703';
import { Component704 } from '../c7/c704';
import { Component705 } from '../c7/c705';

interface Item234<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode234 { Compact, Expanded, Hidden }

export interface Component234Props extends BaseProps {
  label?: string;
  initialMode?: Mode234;
  children?: ReactNode;
}

function computeItems234(seed: number, size: number): Item234[] {
  const items: Item234[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 541) % 997 });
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

export function Component234({ id, depth, className, onSelect, label = 'Component 234', initialMode = Mode234.Compact }: Component234Props) {
  const [mode, setMode] = useState<Mode234>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems234(541, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode234.Compact ? Mode234.Expanded : Mode234.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode234.Hidden) return null;

  return (
    <section className={classNames('component-234', className, mode === Mode234.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode234.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component703 id={id + '-703'} depth={depth + 1} onSelect={onSelect} />
        <Component704 id={id + '-704'} depth={depth + 1} onSelect={onSelect} />
        <Component705 id={id + '-705'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
