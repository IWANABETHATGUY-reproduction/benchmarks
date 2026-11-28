import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component7 } from './c7';
import { Component8 } from './c8';
import { Component9 } from './c9';

interface Item2<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode2 { Compact, Expanded, Hidden }

export interface Component2Props extends BaseProps {
  label?: string;
  initialMode?: Mode2;
  children?: ReactNode;
}

function computeItems2(seed: number, size: number): Item2[] {
  const items: Item2[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 527) % 997 });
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

export function Component2({ id, depth, className, onSelect, label = 'Component 2', initialMode = Mode2.Compact }: Component2Props) {
  const [mode, setMode] = useState<Mode2>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems2(527, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode2.Compact ? Mode2.Expanded : Mode2.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode2.Hidden) return null;

  return (
    <section className={classNames('component-2', className, mode === Mode2.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode2.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component7 id={id + '-7'} depth={depth + 1} onSelect={onSelect} />
        <Component8 id={id + '-8'} depth={depth + 1} onSelect={onSelect} />
        <Component9 id={id + '-9'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
