import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1582 } from '../c15/c1582';
import { Component1583 } from '../c15/c1583';
import { Component1584 } from '../c15/c1584';

interface Item527<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode527 { Compact, Expanded, Hidden }

export interface Component527Props extends BaseProps {
  label?: string;
  initialMode?: Mode527;
  children?: ReactNode;
}

function computeItems527(seed: number, size: number): Item527[] {
  const items: Item527[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 627) % 997 });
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

export function Component527({ id, depth, className, onSelect, label = 'Component 527', initialMode = Mode527.Compact }: Component527Props) {
  const [mode, setMode] = useState<Mode527>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems527(627, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode527.Compact ? Mode527.Expanded : Mode527.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode527.Hidden) return null;

  return (
    <section className={classNames('component-527', className, mode === Mode527.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode527.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1582 id={id + '-1582'} depth={depth + 1} onSelect={onSelect} />
        <Component1583 id={id + '-1583'} depth={depth + 1} onSelect={onSelect} />
        <Component1584 id={id + '-1584'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
