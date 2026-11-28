import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component622 } from '../c6/c622';
import { Component623 } from '../c6/c623';
import { Component624 } from '../c6/c624';

interface Item207<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode207 { Compact, Expanded, Hidden }

export interface Component207Props extends BaseProps {
  label?: string;
  initialMode?: Mode207;
  children?: ReactNode;
}

function computeItems207(seed: number, size: number): Item207[] {
  const items: Item207[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 134) % 997 });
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

export function Component207({ id, depth, className, onSelect, label = 'Component 207', initialMode = Mode207.Compact }: Component207Props) {
  const [mode, setMode] = useState<Mode207>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems207(134, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode207.Compact ? Mode207.Expanded : Mode207.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode207.Hidden) return null;

  return (
    <section className={classNames('component-207', className, mode === Mode207.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode207.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component622 id={id + '-622'} depth={depth + 1} onSelect={onSelect} />
        <Component623 id={id + '-623'} depth={depth + 1} onSelect={onSelect} />
        <Component624 id={id + '-624'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
