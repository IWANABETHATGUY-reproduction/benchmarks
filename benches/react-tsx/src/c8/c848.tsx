import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2545 } from '../c25/c2545';
import { Component2546 } from '../c25/c2546';
import { Component2547 } from '../c25/c2547';

interface Item848<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode848 { Compact, Expanded, Hidden }

export interface Component848Props extends BaseProps {
  label?: string;
  initialMode?: Mode848;
  children?: ReactNode;
}

function computeItems848(seed: number, size: number): Item848[] {
  const items: Item848[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 916) % 997 });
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

export function Component848({ id, depth, className, onSelect, label = 'Component 848', initialMode = Mode848.Compact }: Component848Props) {
  const [mode, setMode] = useState<Mode848>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems848(916, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode848.Compact ? Mode848.Expanded : Mode848.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode848.Hidden) return null;

  return (
    <section className={classNames('component-848', className, mode === Mode848.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode848.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2545 id={id + '-2545'} depth={depth + 1} onSelect={onSelect} />
        <Component2546 id={id + '-2546'} depth={depth + 1} onSelect={onSelect} />
        <Component2547 id={id + '-2547'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
