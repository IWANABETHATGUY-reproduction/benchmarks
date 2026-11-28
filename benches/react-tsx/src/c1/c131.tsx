import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component394 } from '../c3/c394';
import { Component395 } from '../c3/c395';
import { Component396 } from '../c3/c396';

interface Item131<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode131 { Compact, Expanded, Hidden }

export interface Component131Props extends BaseProps {
  label?: string;
  initialMode?: Mode131;
  children?: ReactNode;
}

function computeItems131(seed: number, size: number): Item131[] {
  const items: Item131[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 861) % 997 });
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

export function Component131({ id, depth, className, onSelect, label = 'Component 131', initialMode = Mode131.Compact }: Component131Props) {
  const [mode, setMode] = useState<Mode131>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems131(861, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode131.Compact ? Mode131.Expanded : Mode131.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode131.Hidden) return null;

  return (
    <section className={classNames('component-131', className, mode === Mode131.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode131.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component394 id={id + '-394'} depth={depth + 1} onSelect={onSelect} />
        <Component395 id={id + '-395'} depth={depth + 1} onSelect={onSelect} />
        <Component396 id={id + '-396'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
