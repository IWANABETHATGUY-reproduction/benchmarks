import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4969 } from '../c49/c4969';
import { Component4970 } from '../c49/c4970';
import { Component4971 } from '../c49/c4971';

interface Item1656<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1656 { Compact, Expanded, Hidden }

export interface Component1656Props extends BaseProps {
  label?: string;
  initialMode?: Mode1656;
  children?: ReactNode;
}

function computeItems1656(seed: number, size: number): Item1656[] {
  const items: Item1656[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 46) % 997 });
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

export function Component1656({ id, depth, className, onSelect, label = 'Component 1656', initialMode = Mode1656.Compact }: Component1656Props) {
  const [mode, setMode] = useState<Mode1656>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1656(46, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1656.Compact ? Mode1656.Expanded : Mode1656.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1656.Hidden) return null;

  return (
    <section className={classNames('component-1656', className, mode === Mode1656.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1656.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4969 id={id + '-4969'} depth={depth + 1} onSelect={onSelect} />
        <Component4970 id={id + '-4970'} depth={depth + 1} onSelect={onSelect} />
        <Component4971 id={id + '-4971'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
