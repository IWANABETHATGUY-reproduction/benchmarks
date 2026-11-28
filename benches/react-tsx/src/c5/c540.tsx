import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1621 } from '../c16/c1621';
import { Component1622 } from '../c16/c1622';
import { Component1623 } from '../c16/c1623';

interface Item540<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode540 { Compact, Expanded, Hidden }

export interface Component540Props extends BaseProps {
  label?: string;
  initialMode?: Mode540;
  children?: ReactNode;
}

function computeItems540(seed: number, size: number): Item540[] {
  const items: Item540[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 893) % 997 });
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

export function Component540({ id, depth, className, onSelect, label = 'Component 540', initialMode = Mode540.Compact }: Component540Props) {
  const [mode, setMode] = useState<Mode540>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems540(893, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode540.Compact ? Mode540.Expanded : Mode540.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode540.Hidden) return null;

  return (
    <section className={classNames('component-540', className, mode === Mode540.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode540.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1621 id={id + '-1621'} depth={depth + 1} onSelect={onSelect} />
        <Component1622 id={id + '-1622'} depth={depth + 1} onSelect={onSelect} />
        <Component1623 id={id + '-1623'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
