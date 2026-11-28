import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2035 } from '../c20/c2035';
import { Component2036 } from '../c20/c2036';
import { Component2037 } from '../c20/c2037';

interface Item678<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode678 { Compact, Expanded, Hidden }

export interface Component678Props extends BaseProps {
  label?: string;
  initialMode?: Mode678;
  children?: ReactNode;
}

function computeItems678(seed: number, size: number): Item678[] {
  const items: Item678[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 259) % 997 });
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

export function Component678({ id, depth, className, onSelect, label = 'Component 678', initialMode = Mode678.Compact }: Component678Props) {
  const [mode, setMode] = useState<Mode678>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems678(259, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode678.Compact ? Mode678.Expanded : Mode678.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode678.Hidden) return null;

  return (
    <section className={classNames('component-678', className, mode === Mode678.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode678.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2035 id={id + '-2035'} depth={depth + 1} onSelect={onSelect} />
        <Component2036 id={id + '-2036'} depth={depth + 1} onSelect={onSelect} />
        <Component2037 id={id + '-2037'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
