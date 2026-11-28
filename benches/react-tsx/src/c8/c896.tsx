import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2689 } from '../c26/c2689';
import { Component2690 } from '../c26/c2690';
import { Component2691 } from '../c26/c2691';

interface Item896<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode896 { Compact, Expanded, Hidden }

export interface Component896Props extends BaseProps {
  label?: string;
  initialMode?: Mode896;
  children?: ReactNode;
}

function computeItems896(seed: number, size: number): Item896[] {
  const items: Item896[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 313) % 997 });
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

export function Component896({ id, depth, className, onSelect, label = 'Component 896', initialMode = Mode896.Compact }: Component896Props) {
  const [mode, setMode] = useState<Mode896>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems896(313, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode896.Compact ? Mode896.Expanded : Mode896.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode896.Hidden) return null;

  return (
    <section className={classNames('component-896', className, mode === Mode896.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode896.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2689 id={id + '-2689'} depth={depth + 1} onSelect={onSelect} />
        <Component2690 id={id + '-2690'} depth={depth + 1} onSelect={onSelect} />
        <Component2691 id={id + '-2691'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
