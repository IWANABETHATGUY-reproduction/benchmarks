import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1969 } from '../c19/c1969';
import { Component1970 } from '../c19/c1970';
import { Component1971 } from '../c19/c1971';

interface Item656<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode656 { Compact, Expanded, Hidden }

export interface Component656Props extends BaseProps {
  label?: string;
  initialMode?: Mode656;
  children?: ReactNode;
}

function computeItems656(seed: number, size: number): Item656[] {
  const items: Item656[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 547) % 997 });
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

export function Component656({ id, depth, className, onSelect, label = 'Component 656', initialMode = Mode656.Compact }: Component656Props) {
  const [mode, setMode] = useState<Mode656>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems656(547, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode656.Compact ? Mode656.Expanded : Mode656.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode656.Hidden) return null;

  return (
    <section className={classNames('component-656', className, mode === Mode656.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode656.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1969 id={id + '-1969'} depth={depth + 1} onSelect={onSelect} />
        <Component1970 id={id + '-1970'} depth={depth + 1} onSelect={onSelect} />
        <Component1971 id={id + '-1971'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
