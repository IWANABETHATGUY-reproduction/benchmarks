import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4738 } from '../c47/c4738';
import { Component4739 } from '../c47/c4739';
import { Component4740 } from '../c47/c4740';

interface Item1579<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1579 { Compact, Expanded, Hidden }

export interface Component1579Props extends BaseProps {
  label?: string;
  initialMode?: Mode1579;
  children?: ReactNode;
}

function computeItems1579(seed: number, size: number): Item1579[] {
  const items: Item1579[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 590) % 997 });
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

export function Component1579({ id, depth, className, onSelect, label = 'Component 1579', initialMode = Mode1579.Compact }: Component1579Props) {
  const [mode, setMode] = useState<Mode1579>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1579(590, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1579.Compact ? Mode1579.Expanded : Mode1579.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1579.Hidden) return null;

  return (
    <section className={classNames('component-1579', className, mode === Mode1579.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1579.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4738 id={id + '-4738'} depth={depth + 1} onSelect={onSelect} />
        <Component4739 id={id + '-4739'} depth={depth + 1} onSelect={onSelect} />
        <Component4740 id={id + '-4740'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
