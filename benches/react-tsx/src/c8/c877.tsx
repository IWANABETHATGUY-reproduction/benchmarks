import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2632 } from '../c26/c2632';
import { Component2633 } from '../c26/c2633';
import { Component2634 } from '../c26/c2634';

interface Item877<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode877 { Compact, Expanded, Hidden }

export interface Component877Props extends BaseProps {
  label?: string;
  initialMode?: Mode877;
  children?: ReactNode;
}

function computeItems877(seed: number, size: number): Item877[] {
  const items: Item877[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 92) % 997 });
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

export function Component877({ id, depth, className, onSelect, label = 'Component 877', initialMode = Mode877.Compact }: Component877Props) {
  const [mode, setMode] = useState<Mode877>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems877(92, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode877.Compact ? Mode877.Expanded : Mode877.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode877.Hidden) return null;

  return (
    <section className={classNames('component-877', className, mode === Mode877.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode877.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2632 id={id + '-2632'} depth={depth + 1} onSelect={onSelect} />
        <Component2633 id={id + '-2633'} depth={depth + 1} onSelect={onSelect} />
        <Component2634 id={id + '-2634'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
