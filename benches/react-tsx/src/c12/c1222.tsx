import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3667 } from '../c36/c3667';
import { Component3668 } from '../c36/c3668';
import { Component3669 } from '../c36/c3669';

interface Item1222<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1222 { Compact, Expanded, Hidden }

export interface Component1222Props extends BaseProps {
  label?: string;
  initialMode?: Mode1222;
  children?: ReactNode;
}

function computeItems1222(seed: number, size: number): Item1222[] {
  const items: Item1222[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 575) % 997 });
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

export function Component1222({ id, depth, className, onSelect, label = 'Component 1222', initialMode = Mode1222.Compact }: Component1222Props) {
  const [mode, setMode] = useState<Mode1222>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1222(575, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1222.Compact ? Mode1222.Expanded : Mode1222.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1222.Hidden) return null;

  return (
    <section className={classNames('component-1222', className, mode === Mode1222.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1222.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3667 id={id + '-3667'} depth={depth + 1} onSelect={onSelect} />
        <Component3668 id={id + '-3668'} depth={depth + 1} onSelect={onSelect} />
        <Component3669 id={id + '-3669'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
