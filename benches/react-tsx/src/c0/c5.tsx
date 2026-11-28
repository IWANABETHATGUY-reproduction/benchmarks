import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component16 } from './c16';
import { Component17 } from './c17';
import { Component18 } from './c18';

interface Item5<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode5 { Compact, Expanded, Hidden }

export interface Component5Props extends BaseProps {
  label?: string;
  initialMode?: Mode5;
  children?: ReactNode;
}

function computeItems5(seed: number, size: number): Item5[] {
  const items: Item5[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 281) % 997 });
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

export function Component5({ id, depth, className, onSelect, label = 'Component 5', initialMode = Mode5.Compact }: Component5Props) {
  const [mode, setMode] = useState<Mode5>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems5(281, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode5.Compact ? Mode5.Expanded : Mode5.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode5.Hidden) return null;

  return (
    <section className={classNames('component-5', className, mode === Mode5.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode5.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component16 id={id + '-16'} depth={depth + 1} onSelect={onSelect} />
        <Component17 id={id + '-17'} depth={depth + 1} onSelect={onSelect} />
        <Component18 id={id + '-18'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
