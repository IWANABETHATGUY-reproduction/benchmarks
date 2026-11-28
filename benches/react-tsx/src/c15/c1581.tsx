import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4744 } from '../c47/c4744';
import { Component4745 } from '../c47/c4745';
import { Component4746 } from '../c47/c4746';

interface Item1581<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1581 { Compact, Expanded, Hidden }

export interface Component1581Props extends BaseProps {
  label?: string;
  initialMode?: Mode1581;
  children?: ReactNode;
}

function computeItems1581(seed: number, size: number): Item1581[] {
  const items: Item1581[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 631) % 997 });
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

export function Component1581({ id, depth, className, onSelect, label = 'Component 1581', initialMode = Mode1581.Compact }: Component1581Props) {
  const [mode, setMode] = useState<Mode1581>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1581(631, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1581.Compact ? Mode1581.Expanded : Mode1581.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1581.Hidden) return null;

  return (
    <section className={classNames('component-1581', className, mode === Mode1581.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1581.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4744 id={id + '-4744'} depth={depth + 1} onSelect={onSelect} />
        <Component4745 id={id + '-4745'} depth={depth + 1} onSelect={onSelect} />
        <Component4746 id={id + '-4746'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
