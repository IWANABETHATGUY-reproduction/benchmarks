import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1276 } from '../c12/c1276';
import { Component1277 } from '../c12/c1277';
import { Component1278 } from '../c12/c1278';

interface Item425<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode425 { Compact, Expanded, Hidden }

export interface Component425Props extends BaseProps {
  label?: string;
  initialMode?: Mode425;
  children?: ReactNode;
}

function computeItems425(seed: number, size: number): Item425[] {
  const items: Item425[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 179) % 997 });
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

export function Component425({ id, depth, className, onSelect, label = 'Component 425', initialMode = Mode425.Compact }: Component425Props) {
  const [mode, setMode] = useState<Mode425>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems425(179, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode425.Compact ? Mode425.Expanded : Mode425.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode425.Hidden) return null;

  return (
    <section className={classNames('component-425', className, mode === Mode425.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode425.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1276 id={id + '-1276'} depth={depth + 1} onSelect={onSelect} />
        <Component1277 id={id + '-1277'} depth={depth + 1} onSelect={onSelect} />
        <Component1278 id={id + '-1278'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
