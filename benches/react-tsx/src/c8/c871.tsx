import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2614 } from '../c26/c2614';
import { Component2615 } from '../c26/c2615';
import { Component2616 } from '../c26/c2616';

interface Item871<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode871 { Compact, Expanded, Hidden }

export interface Component871Props extends BaseProps {
  label?: string;
  initialMode?: Mode871;
  children?: ReactNode;
}

function computeItems871(seed: number, size: number): Item871[] {
  const items: Item871[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 816) % 997 });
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

export function Component871({ id, depth, className, onSelect, label = 'Component 871', initialMode = Mode871.Compact }: Component871Props) {
  const [mode, setMode] = useState<Mode871>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems871(816, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode871.Compact ? Mode871.Expanded : Mode871.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode871.Hidden) return null;

  return (
    <section className={classNames('component-871', className, mode === Mode871.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode871.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2614 id={id + '-2614'} depth={depth + 1} onSelect={onSelect} />
        <Component2615 id={id + '-2615'} depth={depth + 1} onSelect={onSelect} />
        <Component2616 id={id + '-2616'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
