import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2476 } from '../c24/c2476';
import { Component2477 } from '../c24/c2477';
import { Component2478 } from '../c24/c2478';

interface Item825<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode825 { Compact, Expanded, Hidden }

export interface Component825Props extends BaseProps {
  label?: string;
  initialMode?: Mode825;
  children?: ReactNode;
}

function computeItems825(seed: number, size: number): Item825[] {
  const items: Item825[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 651) % 997 });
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

export function Component825({ id, depth, className, onSelect, label = 'Component 825', initialMode = Mode825.Compact }: Component825Props) {
  const [mode, setMode] = useState<Mode825>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems825(651, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode825.Compact ? Mode825.Expanded : Mode825.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode825.Hidden) return null;

  return (
    <section className={classNames('component-825', className, mode === Mode825.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode825.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2476 id={id + '-2476'} depth={depth + 1} onSelect={onSelect} />
        <Component2477 id={id + '-2477'} depth={depth + 1} onSelect={onSelect} />
        <Component2478 id={id + '-2478'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
