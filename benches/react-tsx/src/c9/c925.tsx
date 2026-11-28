import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2776 } from '../c27/c2776';
import { Component2777 } from '../c27/c2777';
import { Component2778 } from '../c27/c2778';

interface Item925<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode925 { Compact, Expanded, Hidden }

export interface Component925Props extends BaseProps {
  label?: string;
  initialMode?: Mode925;
  children?: ReactNode;
}

function computeItems925(seed: number, size: number): Item925[] {
  const items: Item925[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 336) % 997 });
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

export function Component925({ id, depth, className, onSelect, label = 'Component 925', initialMode = Mode925.Compact }: Component925Props) {
  const [mode, setMode] = useState<Mode925>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems925(336, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode925.Compact ? Mode925.Expanded : Mode925.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode925.Hidden) return null;

  return (
    <section className={classNames('component-925', className, mode === Mode925.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode925.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2776 id={id + '-2776'} depth={depth + 1} onSelect={onSelect} />
        <Component2777 id={id + '-2777'} depth={depth + 1} onSelect={onSelect} />
        <Component2778 id={id + '-2778'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
