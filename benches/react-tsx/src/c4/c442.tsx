import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1327 } from '../c13/c1327';
import { Component1328 } from '../c13/c1328';
import { Component1329 } from '../c13/c1329';

interface Item442<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode442 { Compact, Expanded, Hidden }

export interface Component442Props extends BaseProps {
  label?: string;
  initialMode?: Mode442;
  children?: ReactNode;
}

function computeItems442(seed: number, size: number): Item442[] {
  const items: Item442[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 824) % 997 });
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

export function Component442({ id, depth, className, onSelect, label = 'Component 442', initialMode = Mode442.Compact }: Component442Props) {
  const [mode, setMode] = useState<Mode442>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems442(824, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode442.Compact ? Mode442.Expanded : Mode442.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode442.Hidden) return null;

  return (
    <section className={classNames('component-442', className, mode === Mode442.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode442.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1327 id={id + '-1327'} depth={depth + 1} onSelect={onSelect} />
        <Component1328 id={id + '-1328'} depth={depth + 1} onSelect={onSelect} />
        <Component1329 id={id + '-1329'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
