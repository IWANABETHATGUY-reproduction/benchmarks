import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4288 } from '../c42/c4288';
import { Component4289 } from '../c42/c4289';
import { Component4290 } from '../c42/c4290';

interface Item1429<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1429 { Compact, Expanded, Hidden }

export interface Component1429Props extends BaseProps {
  label?: string;
  initialMode?: Mode1429;
  children?: ReactNode;
}

function computeItems1429(seed: number, size: number): Item1429[] {
  const items: Item1429[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 622) % 997 });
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

export function Component1429({ id, depth, className, onSelect, label = 'Component 1429', initialMode = Mode1429.Compact }: Component1429Props) {
  const [mode, setMode] = useState<Mode1429>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1429(622, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1429.Compact ? Mode1429.Expanded : Mode1429.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1429.Hidden) return null;

  return (
    <section className={classNames('component-1429', className, mode === Mode1429.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1429.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4288 id={id + '-4288'} depth={depth + 1} onSelect={onSelect} />
        <Component4289 id={id + '-4289'} depth={depth + 1} onSelect={onSelect} />
        <Component4290 id={id + '-4290'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
