import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2398 } from '../c23/c2398';
import { Component2399 } from '../c23/c2399';
import { Component2400 } from '../c24/c2400';

interface Item799<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode799 { Compact, Expanded, Hidden }

export interface Component799Props extends BaseProps {
  label?: string;
  initialMode?: Mode799;
  children?: ReactNode;
}

function computeItems799(seed: number, size: number): Item799[] {
  const items: Item799[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 770) % 997 });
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

export function Component799({ id, depth, className, onSelect, label = 'Component 799', initialMode = Mode799.Compact }: Component799Props) {
  const [mode, setMode] = useState<Mode799>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems799(770, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode799.Compact ? Mode799.Expanded : Mode799.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode799.Hidden) return null;

  return (
    <section className={classNames('component-799', className, mode === Mode799.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode799.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2398 id={id + '-2398'} depth={depth + 1} onSelect={onSelect} />
        <Component2399 id={id + '-2399'} depth={depth + 1} onSelect={onSelect} />
        <Component2400 id={id + '-2400'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
