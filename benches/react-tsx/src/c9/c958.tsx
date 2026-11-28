import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2875 } from '../c28/c2875';
import { Component2876 } from '../c28/c2876';
import { Component2877 } from '../c28/c2877';

interface Item958<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode958 { Compact, Expanded, Hidden }

export interface Component958Props extends BaseProps {
  label?: string;
  initialMode?: Mode958;
  children?: ReactNode;
}

function computeItems958(seed: number, size: number): Item958[] {
  const items: Item958[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 12) % 997 });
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

export function Component958({ id, depth, className, onSelect, label = 'Component 958', initialMode = Mode958.Compact }: Component958Props) {
  const [mode, setMode] = useState<Mode958>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems958(12, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode958.Compact ? Mode958.Expanded : Mode958.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode958.Hidden) return null;

  return (
    <section className={classNames('component-958', className, mode === Mode958.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode958.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2875 id={id + '-2875'} depth={depth + 1} onSelect={onSelect} />
        <Component2876 id={id + '-2876'} depth={depth + 1} onSelect={onSelect} />
        <Component2877 id={id + '-2877'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
