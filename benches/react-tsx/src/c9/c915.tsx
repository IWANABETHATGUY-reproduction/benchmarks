import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2746 } from '../c27/c2746';
import { Component2747 } from '../c27/c2747';
import { Component2748 } from '../c27/c2748';

interface Item915<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode915 { Compact, Expanded, Hidden }

export interface Component915Props extends BaseProps {
  label?: string;
  initialMode?: Mode915;
  children?: ReactNode;
}

function computeItems915(seed: number, size: number): Item915[] {
  const items: Item915[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 229) % 997 });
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

export function Component915({ id, depth, className, onSelect, label = 'Component 915', initialMode = Mode915.Compact }: Component915Props) {
  const [mode, setMode] = useState<Mode915>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems915(229, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode915.Compact ? Mode915.Expanded : Mode915.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode915.Hidden) return null;

  return (
    <section className={classNames('component-915', className, mode === Mode915.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode915.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2746 id={id + '-2746'} depth={depth + 1} onSelect={onSelect} />
        <Component2747 id={id + '-2747'} depth={depth + 1} onSelect={onSelect} />
        <Component2748 id={id + '-2748'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
