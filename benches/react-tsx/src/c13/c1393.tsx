import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4180 } from '../c41/c4180';
import { Component4181 } from '../c41/c4181';
import { Component4182 } from '../c41/c4182';

interface Item1393<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1393 { Compact, Expanded, Hidden }

export interface Component1393Props extends BaseProps {
  label?: string;
  initialMode?: Mode1393;
  children?: ReactNode;
}

function computeItems1393(seed: number, size: number): Item1393[] {
  const items: Item1393[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 101) % 997 });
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

export function Component1393({ id, depth, className, onSelect, label = 'Component 1393', initialMode = Mode1393.Compact }: Component1393Props) {
  const [mode, setMode] = useState<Mode1393>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1393(101, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1393.Compact ? Mode1393.Expanded : Mode1393.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1393.Hidden) return null;

  return (
    <section className={classNames('component-1393', className, mode === Mode1393.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1393.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4180 id={id + '-4180'} depth={depth + 1} onSelect={onSelect} />
        <Component4181 id={id + '-4181'} depth={depth + 1} onSelect={onSelect} />
        <Component4182 id={id + '-4182'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
