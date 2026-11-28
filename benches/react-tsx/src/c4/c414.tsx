import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1243 } from '../c12/c1243';
import { Component1244 } from '../c12/c1244';
import { Component1245 } from '../c12/c1245';

interface Item414<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode414 { Compact, Expanded, Hidden }

export interface Component414Props extends BaseProps {
  label?: string;
  initialMode?: Mode414;
  children?: ReactNode;
}

function computeItems414(seed: number, size: number): Item414[] {
  const items: Item414[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 928) % 997 });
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

export function Component414({ id, depth, className, onSelect, label = 'Component 414', initialMode = Mode414.Compact }: Component414Props) {
  const [mode, setMode] = useState<Mode414>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems414(928, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode414.Compact ? Mode414.Expanded : Mode414.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode414.Hidden) return null;

  return (
    <section className={classNames('component-414', className, mode === Mode414.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode414.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1243 id={id + '-1243'} depth={depth + 1} onSelect={onSelect} />
        <Component1244 id={id + '-1244'} depth={depth + 1} onSelect={onSelect} />
        <Component1245 id={id + '-1245'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
