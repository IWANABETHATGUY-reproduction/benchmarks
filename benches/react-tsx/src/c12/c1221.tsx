import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3664 } from '../c36/c3664';
import { Component3665 } from '../c36/c3665';
import { Component3666 } from '../c36/c3666';

interface Item1221<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1221 { Compact, Expanded, Hidden }

export interface Component1221Props extends BaseProps {
  label?: string;
  initialMode?: Mode1221;
  children?: ReactNode;
}

function computeItems1221(seed: number, size: number): Item1221[] {
  const items: Item1221[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 121) % 997 });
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

export function Component1221({ id, depth, className, onSelect, label = 'Component 1221', initialMode = Mode1221.Compact }: Component1221Props) {
  const [mode, setMode] = useState<Mode1221>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1221(121, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1221.Compact ? Mode1221.Expanded : Mode1221.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1221.Hidden) return null;

  return (
    <section className={classNames('component-1221', className, mode === Mode1221.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1221.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3664 id={id + '-3664'} depth={depth + 1} onSelect={onSelect} />
        <Component3665 id={id + '-3665'} depth={depth + 1} onSelect={onSelect} />
        <Component3666 id={id + '-3666'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
