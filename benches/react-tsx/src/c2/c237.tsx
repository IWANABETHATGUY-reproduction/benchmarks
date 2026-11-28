import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component712 } from '../c7/c712';
import { Component713 } from '../c7/c713';
import { Component714 } from '../c7/c714';

interface Item237<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode237 { Compact, Expanded, Hidden }

export interface Component237Props extends BaseProps {
  label?: string;
  initialMode?: Mode237;
  children?: ReactNode;
}

function computeItems237(seed: number, size: number): Item237[] {
  const items: Item237[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 107) % 997 });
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

export function Component237({ id, depth, className, onSelect, label = 'Component 237', initialMode = Mode237.Compact }: Component237Props) {
  const [mode, setMode] = useState<Mode237>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems237(107, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode237.Compact ? Mode237.Expanded : Mode237.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode237.Hidden) return null;

  return (
    <section className={classNames('component-237', className, mode === Mode237.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode237.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component712 id={id + '-712'} depth={depth + 1} onSelect={onSelect} />
        <Component713 id={id + '-713'} depth={depth + 1} onSelect={onSelect} />
        <Component714 id={id + '-714'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
