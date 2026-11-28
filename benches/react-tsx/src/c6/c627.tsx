import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1882 } from '../c18/c1882';
import { Component1883 } from '../c18/c1883';
import { Component1884 } from '../c18/c1884';

interface Item627<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode627 { Compact, Expanded, Hidden }

export interface Component627Props extends BaseProps {
  label?: string;
  initialMode?: Mode627;
  children?: ReactNode;
}

function computeItems627(seed: number, size: number): Item627[] {
  const items: Item627[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 362) % 997 });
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

export function Component627({ id, depth, className, onSelect, label = 'Component 627', initialMode = Mode627.Compact }: Component627Props) {
  const [mode, setMode] = useState<Mode627>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems627(362, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode627.Compact ? Mode627.Expanded : Mode627.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode627.Hidden) return null;

  return (
    <section className={classNames('component-627', className, mode === Mode627.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode627.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1882 id={id + '-1882'} depth={depth + 1} onSelect={onSelect} />
        <Component1883 id={id + '-1883'} depth={depth + 1} onSelect={onSelect} />
        <Component1884 id={id + '-1884'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
