import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2338 } from '../c23/c2338';
import { Component2339 } from '../c23/c2339';
import { Component2340 } from '../c23/c2340';

interface Item779<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode779 { Compact, Expanded, Hidden }

export interface Component779Props extends BaseProps {
  label?: string;
  initialMode?: Mode779;
  children?: ReactNode;
}

function computeItems779(seed: number, size: number): Item779[] {
  const items: Item779[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 676) % 997 });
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

export function Component779({ id, depth, className, onSelect, label = 'Component 779', initialMode = Mode779.Compact }: Component779Props) {
  const [mode, setMode] = useState<Mode779>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems779(676, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode779.Compact ? Mode779.Expanded : Mode779.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode779.Hidden) return null;

  return (
    <section className={classNames('component-779', className, mode === Mode779.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode779.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2338 id={id + '-2338'} depth={depth + 1} onSelect={onSelect} />
        <Component2339 id={id + '-2339'} depth={depth + 1} onSelect={onSelect} />
        <Component2340 id={id + '-2340'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
