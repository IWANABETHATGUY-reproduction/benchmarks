import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1789 } from '../c17/c1789';
import { Component1790 } from '../c17/c1790';
import { Component1791 } from '../c17/c1791';

interface Item596<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode596 { Compact, Expanded, Hidden }

export interface Component596Props extends BaseProps {
  label?: string;
  initialMode?: Mode596;
  children?: ReactNode;
}

function computeItems596(seed: number, size: number): Item596[] {
  const items: Item596[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 171) % 997 });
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

export function Component596({ id, depth, className, onSelect, label = 'Component 596', initialMode = Mode596.Compact }: Component596Props) {
  const [mode, setMode] = useState<Mode596>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems596(171, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode596.Compact ? Mode596.Expanded : Mode596.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode596.Hidden) return null;

  return (
    <section className={classNames('component-596', className, mode === Mode596.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode596.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1789 id={id + '-1789'} depth={depth + 1} onSelect={onSelect} />
        <Component1790 id={id + '-1790'} depth={depth + 1} onSelect={onSelect} />
        <Component1791 id={id + '-1791'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
