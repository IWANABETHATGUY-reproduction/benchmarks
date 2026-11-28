import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2536 } from '../c25/c2536';
import { Component2537 } from '../c25/c2537';
import { Component2538 } from '../c25/c2538';

interface Item845<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode845 { Compact, Expanded, Hidden }

export interface Component845Props extends BaseProps {
  label?: string;
  initialMode?: Mode845;
  children?: ReactNode;
}

function computeItems845(seed: number, size: number): Item845[] {
  const items: Item845[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 221) % 997 });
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

export function Component845({ id, depth, className, onSelect, label = 'Component 845', initialMode = Mode845.Compact }: Component845Props) {
  const [mode, setMode] = useState<Mode845>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems845(221, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode845.Compact ? Mode845.Expanded : Mode845.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode845.Hidden) return null;

  return (
    <section className={classNames('component-845', className, mode === Mode845.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode845.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2536 id={id + '-2536'} depth={depth + 1} onSelect={onSelect} />
        <Component2537 id={id + '-2537'} depth={depth + 1} onSelect={onSelect} />
        <Component2538 id={id + '-2538'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
