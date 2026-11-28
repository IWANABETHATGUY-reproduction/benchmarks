import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2908 } from '../c29/c2908';
import { Component2909 } from '../c29/c2909';
import { Component2910 } from '../c29/c2910';

interface Item969<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode969 { Compact, Expanded, Hidden }

export interface Component969Props extends BaseProps {
  label?: string;
  initialMode?: Mode969;
  children?: ReactNode;
}

function computeItems969(seed: number, size: number): Item969[] {
  const items: Item969[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 421) % 997 });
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

export function Component969({ id, depth, className, onSelect, label = 'Component 969', initialMode = Mode969.Compact }: Component969Props) {
  const [mode, setMode] = useState<Mode969>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems969(421, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode969.Compact ? Mode969.Expanded : Mode969.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode969.Hidden) return null;

  return (
    <section className={classNames('component-969', className, mode === Mode969.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode969.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2908 id={id + '-2908'} depth={depth + 1} onSelect={onSelect} />
        <Component2909 id={id + '-2909'} depth={depth + 1} onSelect={onSelect} />
        <Component2910 id={id + '-2910'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
