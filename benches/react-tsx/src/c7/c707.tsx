import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2122 } from '../c21/c2122';
import { Component2123 } from '../c21/c2123';
import { Component2124 } from '../c21/c2124';

interface Item707<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode707 { Compact, Expanded, Hidden }

export interface Component707Props extends BaseProps {
  label?: string;
  initialMode?: Mode707;
  children?: ReactNode;
}

function computeItems707(seed: number, size: number): Item707[] {
  const items: Item707[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 358) % 997 });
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

export function Component707({ id, depth, className, onSelect, label = 'Component 707', initialMode = Mode707.Compact }: Component707Props) {
  const [mode, setMode] = useState<Mode707>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems707(358, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode707.Compact ? Mode707.Expanded : Mode707.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode707.Hidden) return null;

  return (
    <section className={classNames('component-707', className, mode === Mode707.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode707.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2122 id={id + '-2122'} depth={depth + 1} onSelect={onSelect} />
        <Component2123 id={id + '-2123'} depth={depth + 1} onSelect={onSelect} />
        <Component2124 id={id + '-2124'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
