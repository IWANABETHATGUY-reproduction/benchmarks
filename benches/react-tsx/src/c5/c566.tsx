import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1699 } from '../c16/c1699';
import { Component1700 } from '../c17/c1700';
import { Component1701 } from '../c17/c1701';

interface Item566<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode566 { Compact, Expanded, Hidden }

export interface Component566Props extends BaseProps {
  label?: string;
  initialMode?: Mode566;
  children?: ReactNode;
}

function computeItems566(seed: number, size: number): Item566[] {
  const items: Item566[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 230) % 997 });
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

export function Component566({ id, depth, className, onSelect, label = 'Component 566', initialMode = Mode566.Compact }: Component566Props) {
  const [mode, setMode] = useState<Mode566>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems566(230, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode566.Compact ? Mode566.Expanded : Mode566.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode566.Hidden) return null;

  return (
    <section className={classNames('component-566', className, mode === Mode566.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode566.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1699 id={id + '-1699'} depth={depth + 1} onSelect={onSelect} />
        <Component1700 id={id + '-1700'} depth={depth + 1} onSelect={onSelect} />
        <Component1701 id={id + '-1701'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
