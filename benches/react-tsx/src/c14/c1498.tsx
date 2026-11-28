import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4495 } from '../c44/c4495';
import { Component4496 } from '../c44/c4496';
import { Component4497 } from '../c44/c4497';

interface Item1498<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1498 { Compact, Expanded, Hidden }

export interface Component1498Props extends BaseProps {
  label?: string;
  initialMode?: Mode1498;
  children?: ReactNode;
}

function computeItems1498(seed: number, size: number): Item1498[] {
  const items: Item1498[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 805) % 997 });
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

export function Component1498({ id, depth, className, onSelect, label = 'Component 1498', initialMode = Mode1498.Compact }: Component1498Props) {
  const [mode, setMode] = useState<Mode1498>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1498(805, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1498.Compact ? Mode1498.Expanded : Mode1498.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1498.Hidden) return null;

  return (
    <section className={classNames('component-1498', className, mode === Mode1498.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1498.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4495 id={id + '-4495'} depth={depth + 1} onSelect={onSelect} />
        <Component4496 id={id + '-4496'} depth={depth + 1} onSelect={onSelect} />
        <Component4497 id={id + '-4497'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
