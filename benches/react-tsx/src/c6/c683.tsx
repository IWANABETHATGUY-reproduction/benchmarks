import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2050 } from '../c20/c2050';
import { Component2051 } from '../c20/c2051';
import { Component2052 } from '../c20/c2052';

interface Item683<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode683 { Compact, Expanded, Hidden }

export interface Component683Props extends BaseProps {
  label?: string;
  initialMode?: Mode683;
  children?: ReactNode;
}

function computeItems683(seed: number, size: number): Item683[] {
  const items: Item683[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 405) % 997 });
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

export function Component683({ id, depth, className, onSelect, label = 'Component 683', initialMode = Mode683.Compact }: Component683Props) {
  const [mode, setMode] = useState<Mode683>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems683(405, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode683.Compact ? Mode683.Expanded : Mode683.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode683.Hidden) return null;

  return (
    <section className={classNames('component-683', className, mode === Mode683.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode683.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2050 id={id + '-2050'} depth={depth + 1} onSelect={onSelect} />
        <Component2051 id={id + '-2051'} depth={depth + 1} onSelect={onSelect} />
        <Component2052 id={id + '-2052'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
