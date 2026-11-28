import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2101 } from '../c21/c2101';
import { Component2102 } from '../c21/c2102';
import { Component2103 } from '../c21/c2103';

interface Item700<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode700 { Compact, Expanded, Hidden }

export interface Component700Props extends BaseProps {
  label?: string;
  initialMode?: Mode700;
  children?: ReactNode;
}

function computeItems700(seed: number, size: number): Item700[] {
  const items: Item700[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 119) % 997 });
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

export function Component700({ id, depth, className, onSelect, label = 'Component 700', initialMode = Mode700.Compact }: Component700Props) {
  const [mode, setMode] = useState<Mode700>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems700(119, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode700.Compact ? Mode700.Expanded : Mode700.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode700.Hidden) return null;

  return (
    <section className={classNames('component-700', className, mode === Mode700.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode700.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2101 id={id + '-2101'} depth={depth + 1} onSelect={onSelect} />
        <Component2102 id={id + '-2102'} depth={depth + 1} onSelect={onSelect} />
        <Component2103 id={id + '-2103'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
