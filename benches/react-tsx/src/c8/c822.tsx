import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2467 } from '../c24/c2467';
import { Component2468 } from '../c24/c2468';
import { Component2469 } from '../c24/c2469';

interface Item822<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode822 { Compact, Expanded, Hidden }

export interface Component822Props extends BaseProps {
  label?: string;
  initialMode?: Mode822;
  children?: ReactNode;
}

function computeItems822(seed: number, size: number): Item822[] {
  const items: Item822[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 833) % 997 });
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

export function Component822({ id, depth, className, onSelect, label = 'Component 822', initialMode = Mode822.Compact }: Component822Props) {
  const [mode, setMode] = useState<Mode822>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems822(833, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode822.Compact ? Mode822.Expanded : Mode822.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode822.Hidden) return null;

  return (
    <section className={classNames('component-822', className, mode === Mode822.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode822.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2467 id={id + '-2467'} depth={depth + 1} onSelect={onSelect} />
        <Component2468 id={id + '-2468'} depth={depth + 1} onSelect={onSelect} />
        <Component2469 id={id + '-2469'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
