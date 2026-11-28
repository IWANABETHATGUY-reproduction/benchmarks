import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2749 } from '../c27/c2749';
import { Component2750 } from '../c27/c2750';
import { Component2751 } from '../c27/c2751';

interface Item916<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode916 { Compact, Expanded, Hidden }

export interface Component916Props extends BaseProps {
  label?: string;
  initialMode?: Mode916;
  children?: ReactNode;
}

function computeItems916(seed: number, size: number): Item916[] {
  const items: Item916[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 567) % 997 });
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

export function Component916({ id, depth, className, onSelect, label = 'Component 916', initialMode = Mode916.Compact }: Component916Props) {
  const [mode, setMode] = useState<Mode916>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems916(567, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode916.Compact ? Mode916.Expanded : Mode916.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode916.Hidden) return null;

  return (
    <section className={classNames('component-916', className, mode === Mode916.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode916.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2749 id={id + '-2749'} depth={depth + 1} onSelect={onSelect} />
        <Component2750 id={id + '-2750'} depth={depth + 1} onSelect={onSelect} />
        <Component2751 id={id + '-2751'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
