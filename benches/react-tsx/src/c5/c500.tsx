import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1501 } from '../c15/c1501';
import { Component1502 } from '../c15/c1502';
import { Component1503 } from '../c15/c1503';

interface Item500<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode500 { Compact, Expanded, Hidden }

export interface Component500Props extends BaseProps {
  label?: string;
  initialMode?: Mode500;
  children?: ReactNode;
}

function computeItems500(seed: number, size: number): Item500[] {
  const items: Item500[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 759) % 997 });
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

export function Component500({ id, depth, className, onSelect, label = 'Component 500', initialMode = Mode500.Compact }: Component500Props) {
  const [mode, setMode] = useState<Mode500>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems500(759, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode500.Compact ? Mode500.Expanded : Mode500.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode500.Hidden) return null;

  return (
    <section className={classNames('component-500', className, mode === Mode500.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode500.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1501 id={id + '-1501'} depth={depth + 1} onSelect={onSelect} />
        <Component1502 id={id + '-1502'} depth={depth + 1} onSelect={onSelect} />
        <Component1503 id={id + '-1503'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
