import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component664 } from '../c6/c664';
import { Component665 } from '../c6/c665';
import { Component666 } from '../c6/c666';

interface Item221<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode221 { Compact, Expanded, Hidden }

export interface Component221Props extends BaseProps {
  label?: string;
  initialMode?: Mode221;
  children?: ReactNode;
}

function computeItems221(seed: number, size: number): Item221[] {
  const items: Item221[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 31) % 997 });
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

export function Component221({ id, depth, className, onSelect, label = 'Component 221', initialMode = Mode221.Compact }: Component221Props) {
  const [mode, setMode] = useState<Mode221>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems221(31, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode221.Compact ? Mode221.Expanded : Mode221.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode221.Hidden) return null;

  return (
    <section className={classNames('component-221', className, mode === Mode221.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode221.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component664 id={id + '-664'} depth={depth + 1} onSelect={onSelect} />
        <Component665 id={id + '-665'} depth={depth + 1} onSelect={onSelect} />
        <Component666 id={id + '-666'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
