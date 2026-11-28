import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4783 } from '../c47/c4783';
import { Component4784 } from '../c47/c4784';
import { Component4785 } from '../c47/c4785';

interface Item1594<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1594 { Compact, Expanded, Hidden }

export interface Component1594Props extends BaseProps {
  label?: string;
  initialMode?: Mode1594;
  children?: ReactNode;
}

function computeItems1594(seed: number, size: number): Item1594[] {
  const items: Item1594[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 187) % 997 });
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

export function Component1594({ id, depth, className, onSelect, label = 'Component 1594', initialMode = Mode1594.Compact }: Component1594Props) {
  const [mode, setMode] = useState<Mode1594>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1594(187, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1594.Compact ? Mode1594.Expanded : Mode1594.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1594.Hidden) return null;

  return (
    <section className={classNames('component-1594', className, mode === Mode1594.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1594.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4783 id={id + '-4783'} depth={depth + 1} onSelect={onSelect} />
        <Component4784 id={id + '-4784'} depth={depth + 1} onSelect={onSelect} />
        <Component4785 id={id + '-4785'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
