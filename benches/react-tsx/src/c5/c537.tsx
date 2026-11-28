import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1612 } from '../c16/c1612';
import { Component1613 } from '../c16/c1613';
import { Component1614 } from '../c16/c1614';

interface Item537<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode537 { Compact, Expanded, Hidden }

export interface Component537Props extends BaseProps {
  label?: string;
  initialMode?: Mode537;
  children?: ReactNode;
}

function computeItems537(seed: number, size: number): Item537[] {
  const items: Item537[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 809) % 997 });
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

export function Component537({ id, depth, className, onSelect, label = 'Component 537', initialMode = Mode537.Compact }: Component537Props) {
  const [mode, setMode] = useState<Mode537>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems537(809, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode537.Compact ? Mode537.Expanded : Mode537.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode537.Hidden) return null;

  return (
    <section className={classNames('component-537', className, mode === Mode537.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode537.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1612 id={id + '-1612'} depth={depth + 1} onSelect={onSelect} />
        <Component1613 id={id + '-1613'} depth={depth + 1} onSelect={onSelect} />
        <Component1614 id={id + '-1614'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
