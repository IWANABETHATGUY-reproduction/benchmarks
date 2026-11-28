import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1747 } from '../c17/c1747';
import { Component1748 } from '../c17/c1748';
import { Component1749 } from '../c17/c1749';

interface Item582<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode582 { Compact, Expanded, Hidden }

export interface Component582Props extends BaseProps {
  label?: string;
  initialMode?: Mode582;
  children?: ReactNode;
}

function computeItems582(seed: number, size: number): Item582[] {
  const items: Item582[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 474) % 997 });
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

export function Component582({ id, depth, className, onSelect, label = 'Component 582', initialMode = Mode582.Compact }: Component582Props) {
  const [mode, setMode] = useState<Mode582>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems582(474, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode582.Compact ? Mode582.Expanded : Mode582.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode582.Hidden) return null;

  return (
    <section className={classNames('component-582', className, mode === Mode582.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode582.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1747 id={id + '-1747'} depth={depth + 1} onSelect={onSelect} />
        <Component1748 id={id + '-1748'} depth={depth + 1} onSelect={onSelect} />
        <Component1749 id={id + '-1749'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
