import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3040 } from '../c30/c3040';
import { Component3041 } from '../c30/c3041';
import { Component3042 } from '../c30/c3042';

interface Item1013<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1013 { Compact, Expanded, Hidden }

export interface Component1013Props extends BaseProps {
  label?: string;
  initialMode?: Mode1013;
  children?: ReactNode;
}

function computeItems1013(seed: number, size: number): Item1013[] {
  const items: Item1013[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 303) % 997 });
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

export function Component1013({ id, depth, className, onSelect, label = 'Component 1013', initialMode = Mode1013.Compact }: Component1013Props) {
  const [mode, setMode] = useState<Mode1013>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1013(303, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1013.Compact ? Mode1013.Expanded : Mode1013.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1013.Hidden) return null;

  return (
    <section className={classNames('component-1013', className, mode === Mode1013.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1013.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3040 id={id + '-3040'} depth={depth + 1} onSelect={onSelect} />
        <Component3041 id={id + '-3041'} depth={depth + 1} onSelect={onSelect} />
        <Component3042 id={id + '-3042'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
