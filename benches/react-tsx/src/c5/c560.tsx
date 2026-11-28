import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1681 } from '../c16/c1681';
import { Component1682 } from '../c16/c1682';
import { Component1683 } from '../c16/c1683';

interface Item560<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode560 { Compact, Expanded, Hidden }

export interface Component560Props extends BaseProps {
  label?: string;
  initialMode?: Mode560;
  children?: ReactNode;
}

function computeItems560(seed: number, size: number): Item560[] {
  const items: Item560[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 200) % 997 });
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

export function Component560({ id, depth, className, onSelect, label = 'Component 560', initialMode = Mode560.Compact }: Component560Props) {
  const [mode, setMode] = useState<Mode560>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems560(200, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode560.Compact ? Mode560.Expanded : Mode560.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode560.Hidden) return null;

  return (
    <section className={classNames('component-560', className, mode === Mode560.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode560.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1681 id={id + '-1681'} depth={depth + 1} onSelect={onSelect} />
        <Component1682 id={id + '-1682'} depth={depth + 1} onSelect={onSelect} />
        <Component1683 id={id + '-1683'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
