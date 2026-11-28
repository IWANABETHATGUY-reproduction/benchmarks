import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1963 } from '../c19/c1963';
import { Component1964 } from '../c19/c1964';
import { Component1965 } from '../c19/c1965';

interface Item654<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode654 { Compact, Expanded, Hidden }

export interface Component654Props extends BaseProps {
  label?: string;
  initialMode?: Mode654;
  children?: ReactNode;
}

function computeItems654(seed: number, size: number): Item654[] {
  const items: Item654[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 509) % 997 });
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

export function Component654({ id, depth, className, onSelect, label = 'Component 654', initialMode = Mode654.Compact }: Component654Props) {
  const [mode, setMode] = useState<Mode654>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems654(509, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode654.Compact ? Mode654.Expanded : Mode654.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode654.Hidden) return null;

  return (
    <section className={classNames('component-654', className, mode === Mode654.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode654.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1963 id={id + '-1963'} depth={depth + 1} onSelect={onSelect} />
        <Component1964 id={id + '-1964'} depth={depth + 1} onSelect={onSelect} />
        <Component1965 id={id + '-1965'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
