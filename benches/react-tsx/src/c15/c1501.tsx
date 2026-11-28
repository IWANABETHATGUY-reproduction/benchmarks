import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4504 } from '../c45/c4504';
import { Component4505 } from '../c45/c4505';
import { Component4506 } from '../c45/c4506';

interface Item1501<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1501 { Compact, Expanded, Hidden }

export interface Component1501Props extends BaseProps {
  label?: string;
  initialMode?: Mode1501;
  children?: ReactNode;
}

function computeItems1501(seed: number, size: number): Item1501[] {
  const items: Item1501[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 134) % 997 });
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

export function Component1501({ id, depth, className, onSelect, label = 'Component 1501', initialMode = Mode1501.Compact }: Component1501Props) {
  const [mode, setMode] = useState<Mode1501>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1501(134, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1501.Compact ? Mode1501.Expanded : Mode1501.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1501.Hidden) return null;

  return (
    <section className={classNames('component-1501', className, mode === Mode1501.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1501.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4504 id={id + '-4504'} depth={depth + 1} onSelect={onSelect} />
        <Component4505 id={id + '-4505'} depth={depth + 1} onSelect={onSelect} />
        <Component4506 id={id + '-4506'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
