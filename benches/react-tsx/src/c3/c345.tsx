import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1036 } from '../c10/c1036';
import { Component1037 } from '../c10/c1037';
import { Component1038 } from '../c10/c1038';

interface Item345<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode345 { Compact, Expanded, Hidden }

export interface Component345Props extends BaseProps {
  label?: string;
  initialMode?: Mode345;
  children?: ReactNode;
}

function computeItems345(seed: number, size: number): Item345[] {
  const items: Item345[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 907) % 997 });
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

export function Component345({ id, depth, className, onSelect, label = 'Component 345', initialMode = Mode345.Compact }: Component345Props) {
  const [mode, setMode] = useState<Mode345>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems345(907, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode345.Compact ? Mode345.Expanded : Mode345.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode345.Hidden) return null;

  return (
    <section className={classNames('component-345', className, mode === Mode345.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode345.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1036 id={id + '-1036'} depth={depth + 1} onSelect={onSelect} />
        <Component1037 id={id + '-1037'} depth={depth + 1} onSelect={onSelect} />
        <Component1038 id={id + '-1038'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
