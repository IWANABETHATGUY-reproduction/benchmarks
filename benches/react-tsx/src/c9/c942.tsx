import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2827 } from '../c28/c2827';
import { Component2828 } from '../c28/c2828';
import { Component2829 } from '../c28/c2829';

interface Item942<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode942 { Compact, Expanded, Hidden }

export interface Component942Props extends BaseProps {
  label?: string;
  initialMode?: Mode942;
  children?: ReactNode;
}

function computeItems942(seed: number, size: number): Item942[] {
  const items: Item942[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 502) % 997 });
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

export function Component942({ id, depth, className, onSelect, label = 'Component 942', initialMode = Mode942.Compact }: Component942Props) {
  const [mode, setMode] = useState<Mode942>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems942(502, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode942.Compact ? Mode942.Expanded : Mode942.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode942.Hidden) return null;

  return (
    <section className={classNames('component-942', className, mode === Mode942.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode942.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2827 id={id + '-2827'} depth={depth + 1} onSelect={onSelect} />
        <Component2828 id={id + '-2828'} depth={depth + 1} onSelect={onSelect} />
        <Component2829 id={id + '-2829'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
