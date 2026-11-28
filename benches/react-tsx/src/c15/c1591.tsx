import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4774 } from '../c47/c4774';
import { Component4775 } from '../c47/c4775';
import { Component4776 } from '../c47/c4776';

interface Item1591<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1591 { Compact, Expanded, Hidden }

export interface Component1591Props extends BaseProps {
  label?: string;
  initialMode?: Mode1591;
  children?: ReactNode;
}

function computeItems1591(seed: number, size: number): Item1591[] {
  const items: Item1591[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 802) % 997 });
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

export function Component1591({ id, depth, className, onSelect, label = 'Component 1591', initialMode = Mode1591.Compact }: Component1591Props) {
  const [mode, setMode] = useState<Mode1591>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1591(802, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1591.Compact ? Mode1591.Expanded : Mode1591.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1591.Hidden) return null;

  return (
    <section className={classNames('component-1591', className, mode === Mode1591.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1591.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4774 id={id + '-4774'} depth={depth + 1} onSelect={onSelect} />
        <Component4775 id={id + '-4775'} depth={depth + 1} onSelect={onSelect} />
        <Component4776 id={id + '-4776'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
