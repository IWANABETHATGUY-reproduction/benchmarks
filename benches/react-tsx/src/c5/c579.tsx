import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1738 } from '../c17/c1738';
import { Component1739 } from '../c17/c1739';
import { Component1740 } from '../c17/c1740';

interface Item579<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode579 { Compact, Expanded, Hidden }

export interface Component579Props extends BaseProps {
  label?: string;
  initialMode?: Mode579;
  children?: ReactNode;
}

function computeItems579(seed: number, size: number): Item579[] {
  const items: Item579[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 447) % 997 });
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

export function Component579({ id, depth, className, onSelect, label = 'Component 579', initialMode = Mode579.Compact }: Component579Props) {
  const [mode, setMode] = useState<Mode579>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems579(447, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode579.Compact ? Mode579.Expanded : Mode579.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode579.Hidden) return null;

  return (
    <section className={classNames('component-579', className, mode === Mode579.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode579.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1738 id={id + '-1738'} depth={depth + 1} onSelect={onSelect} />
        <Component1739 id={id + '-1739'} depth={depth + 1} onSelect={onSelect} />
        <Component1740 id={id + '-1740'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
