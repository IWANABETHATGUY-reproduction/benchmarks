import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2542 } from '../c25/c2542';
import { Component2543 } from '../c25/c2543';
import { Component2544 } from '../c25/c2544';

interface Item847<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode847 { Compact, Expanded, Hidden }

export interface Component847Props extends BaseProps {
  label?: string;
  initialMode?: Mode847;
  children?: ReactNode;
}

function computeItems847(seed: number, size: number): Item847[] {
  const items: Item847[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 17) % 997 });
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

export function Component847({ id, depth, className, onSelect, label = 'Component 847', initialMode = Mode847.Compact }: Component847Props) {
  const [mode, setMode] = useState<Mode847>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems847(17, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode847.Compact ? Mode847.Expanded : Mode847.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode847.Hidden) return null;

  return (
    <section className={classNames('component-847', className, mode === Mode847.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode847.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2542 id={id + '-2542'} depth={depth + 1} onSelect={onSelect} />
        <Component2543 id={id + '-2543'} depth={depth + 1} onSelect={onSelect} />
        <Component2544 id={id + '-2544'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
