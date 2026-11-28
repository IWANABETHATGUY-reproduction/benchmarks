import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1651 } from '../c16/c1651';
import { Component1652 } from '../c16/c1652';
import { Component1653 } from '../c16/c1653';

interface Item550<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode550 { Compact, Expanded, Hidden }

export interface Component550Props extends BaseProps {
  label?: string;
  initialMode?: Mode550;
  children?: ReactNode;
}

function computeItems550(seed: number, size: number): Item550[] {
  const items: Item550[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 164) % 997 });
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

export function Component550({ id, depth, className, onSelect, label = 'Component 550', initialMode = Mode550.Compact }: Component550Props) {
  const [mode, setMode] = useState<Mode550>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems550(164, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode550.Compact ? Mode550.Expanded : Mode550.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode550.Hidden) return null;

  return (
    <section className={classNames('component-550', className, mode === Mode550.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode550.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1651 id={id + '-1651'} depth={depth + 1} onSelect={onSelect} />
        <Component1652 id={id + '-1652'} depth={depth + 1} onSelect={onSelect} />
        <Component1653 id={id + '-1653'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
