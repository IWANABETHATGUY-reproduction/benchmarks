import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component13 } from './c13';
import { Component14 } from './c14';
import { Component15 } from './c15';

interface Item4<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode4 { Compact, Expanded, Hidden }

export interface Component4Props extends BaseProps {
  label?: string;
  initialMode?: Mode4;
  children?: ReactNode;
}

function computeItems4(seed: number, size: number): Item4[] {
  const items: Item4[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 968) % 997 });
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

export function Component4({ id, depth, className, onSelect, label = 'Component 4', initialMode = Mode4.Compact }: Component4Props) {
  const [mode, setMode] = useState<Mode4>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems4(968, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode4.Compact ? Mode4.Expanded : Mode4.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode4.Hidden) return null;

  return (
    <section className={classNames('component-4', className, mode === Mode4.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode4.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component13 id={id + '-13'} depth={depth + 1} onSelect={onSelect} />
        <Component14 id={id + '-14'} depth={depth + 1} onSelect={onSelect} />
        <Component15 id={id + '-15'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
