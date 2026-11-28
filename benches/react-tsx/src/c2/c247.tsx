import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component742 } from '../c7/c742';
import { Component743 } from '../c7/c743';
import { Component744 } from '../c7/c744';

interface Item247<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode247 { Compact, Expanded, Hidden }

export interface Component247Props extends BaseProps {
  label?: string;
  initialMode?: Mode247;
  children?: ReactNode;
}

function computeItems247(seed: number, size: number): Item247[] {
  const items: Item247[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 767) % 997 });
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

export function Component247({ id, depth, className, onSelect, label = 'Component 247', initialMode = Mode247.Compact }: Component247Props) {
  const [mode, setMode] = useState<Mode247>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems247(767, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode247.Compact ? Mode247.Expanded : Mode247.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode247.Hidden) return null;

  return (
    <section className={classNames('component-247', className, mode === Mode247.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode247.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component742 id={id + '-742'} depth={depth + 1} onSelect={onSelect} />
        <Component743 id={id + '-743'} depth={depth + 1} onSelect={onSelect} />
        <Component744 id={id + '-744'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
