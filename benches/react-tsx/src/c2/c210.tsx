import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component631 } from '../c6/c631';
import { Component632 } from '../c6/c632';
import { Component633 } from '../c6/c633';

interface Item210<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode210 { Compact, Expanded, Hidden }

export interface Component210Props extends BaseProps {
  label?: string;
  initialMode?: Mode210;
  children?: ReactNode;
}

function computeItems210(seed: number, size: number): Item210[] {
  const items: Item210[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 618) % 997 });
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

export function Component210({ id, depth, className, onSelect, label = 'Component 210', initialMode = Mode210.Compact }: Component210Props) {
  const [mode, setMode] = useState<Mode210>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems210(618, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode210.Compact ? Mode210.Expanded : Mode210.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode210.Hidden) return null;

  return (
    <section className={classNames('component-210', className, mode === Mode210.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode210.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component631 id={id + '-631'} depth={depth + 1} onSelect={onSelect} />
        <Component632 id={id + '-632'} depth={depth + 1} onSelect={onSelect} />
        <Component633 id={id + '-633'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
