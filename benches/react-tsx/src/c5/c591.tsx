import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1774 } from '../c17/c1774';
import { Component1775 } from '../c17/c1775';
import { Component1776 } from '../c17/c1776';

interface Item591<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode591 { Compact, Expanded, Hidden }

export interface Component591Props extends BaseProps {
  label?: string;
  initialMode?: Mode591;
  children?: ReactNode;
}

function computeItems591(seed: number, size: number): Item591[] {
  const items: Item591[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 703) % 997 });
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

export function Component591({ id, depth, className, onSelect, label = 'Component 591', initialMode = Mode591.Compact }: Component591Props) {
  const [mode, setMode] = useState<Mode591>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems591(703, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode591.Compact ? Mode591.Expanded : Mode591.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode591.Hidden) return null;

  return (
    <section className={classNames('component-591', className, mode === Mode591.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode591.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1774 id={id + '-1774'} depth={depth + 1} onSelect={onSelect} />
        <Component1775 id={id + '-1775'} depth={depth + 1} onSelect={onSelect} />
        <Component1776 id={id + '-1776'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
