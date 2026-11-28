import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4189 } from '../c41/c4189';
import { Component4190 } from '../c41/c4190';
import { Component4191 } from '../c41/c4191';

interface Item1396<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1396 { Compact, Expanded, Hidden }

export interface Component1396Props extends BaseProps {
  label?: string;
  initialMode?: Mode1396;
  children?: ReactNode;
}

function computeItems1396(seed: number, size: number): Item1396[] {
  const items: Item1396[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 374) % 997 });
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

export function Component1396({ id, depth, className, onSelect, label = 'Component 1396', initialMode = Mode1396.Compact }: Component1396Props) {
  const [mode, setMode] = useState<Mode1396>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1396(374, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1396.Compact ? Mode1396.Expanded : Mode1396.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1396.Hidden) return null;

  return (
    <section className={classNames('component-1396', className, mode === Mode1396.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1396.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4189 id={id + '-4189'} depth={depth + 1} onSelect={onSelect} />
        <Component4190 id={id + '-4190'} depth={depth + 1} onSelect={onSelect} />
        <Component4191 id={id + '-4191'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
