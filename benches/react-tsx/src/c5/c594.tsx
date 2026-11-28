import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1783 } from '../c17/c1783';
import { Component1784 } from '../c17/c1784';
import { Component1785 } from '../c17/c1785';

interface Item594<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode594 { Compact, Expanded, Hidden }

export interface Component594Props extends BaseProps {
  label?: string;
  initialMode?: Mode594;
  children?: ReactNode;
}

function computeItems594(seed: number, size: number): Item594[] {
  const items: Item594[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 717) % 997 });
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

export function Component594({ id, depth, className, onSelect, label = 'Component 594', initialMode = Mode594.Compact }: Component594Props) {
  const [mode, setMode] = useState<Mode594>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems594(717, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode594.Compact ? Mode594.Expanded : Mode594.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode594.Hidden) return null;

  return (
    <section className={classNames('component-594', className, mode === Mode594.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode594.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1783 id={id + '-1783'} depth={depth + 1} onSelect={onSelect} />
        <Component1784 id={id + '-1784'} depth={depth + 1} onSelect={onSelect} />
        <Component1785 id={id + '-1785'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
