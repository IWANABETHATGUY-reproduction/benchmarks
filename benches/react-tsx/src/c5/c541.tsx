import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1624 } from '../c16/c1624';
import { Component1625 } from '../c16/c1625';
import { Component1626 } from '../c16/c1626';

interface Item541<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode541 { Compact, Expanded, Hidden }

export interface Component541Props extends BaseProps {
  label?: string;
  initialMode?: Mode541;
  children?: ReactNode;
}

function computeItems541(seed: number, size: number): Item541[] {
  const items: Item541[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 290) % 997 });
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

export function Component541({ id, depth, className, onSelect, label = 'Component 541', initialMode = Mode541.Compact }: Component541Props) {
  const [mode, setMode] = useState<Mode541>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems541(290, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode541.Compact ? Mode541.Expanded : Mode541.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode541.Hidden) return null;

  return (
    <section className={classNames('component-541', className, mode === Mode541.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode541.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1624 id={id + '-1624'} depth={depth + 1} onSelect={onSelect} />
        <Component1625 id={id + '-1625'} depth={depth + 1} onSelect={onSelect} />
        <Component1626 id={id + '-1626'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
