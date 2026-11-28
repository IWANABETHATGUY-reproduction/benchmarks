import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2446 } from '../c24/c2446';
import { Component2447 } from '../c24/c2447';
import { Component2448 } from '../c24/c2448';

interface Item815<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode815 { Compact, Expanded, Hidden }

export interface Component815Props extends BaseProps {
  label?: string;
  initialMode?: Mode815;
  children?: ReactNode;
}

function computeItems815(seed: number, size: number): Item815[] {
  const items: Item815[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 903) % 997 });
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

export function Component815({ id, depth, className, onSelect, label = 'Component 815', initialMode = Mode815.Compact }: Component815Props) {
  const [mode, setMode] = useState<Mode815>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems815(903, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode815.Compact ? Mode815.Expanded : Mode815.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode815.Hidden) return null;

  return (
    <section className={classNames('component-815', className, mode === Mode815.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode815.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2446 id={id + '-2446'} depth={depth + 1} onSelect={onSelect} />
        <Component2447 id={id + '-2447'} depth={depth + 1} onSelect={onSelect} />
        <Component2448 id={id + '-2448'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
