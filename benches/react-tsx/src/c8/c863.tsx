import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2590 } from '../c25/c2590';
import { Component2591 } from '../c25/c2591';
import { Component2592 } from '../c25/c2592';

interface Item863<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode863 { Compact, Expanded, Hidden }

export interface Component863Props extends BaseProps {
  label?: string;
  initialMode?: Mode863;
  children?: ReactNode;
}

function computeItems863(seed: number, size: number): Item863[] {
  const items: Item863[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 278) % 997 });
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

export function Component863({ id, depth, className, onSelect, label = 'Component 863', initialMode = Mode863.Compact }: Component863Props) {
  const [mode, setMode] = useState<Mode863>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems863(278, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode863.Compact ? Mode863.Expanded : Mode863.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode863.Hidden) return null;

  return (
    <section className={classNames('component-863', className, mode === Mode863.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode863.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2590 id={id + '-2590'} depth={depth + 1} onSelect={onSelect} />
        <Component2591 id={id + '-2591'} depth={depth + 1} onSelect={onSelect} />
        <Component2592 id={id + '-2592'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
