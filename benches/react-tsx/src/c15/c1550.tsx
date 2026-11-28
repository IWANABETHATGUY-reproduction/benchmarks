import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4651 } from '../c46/c4651';
import { Component4652 } from '../c46/c4652';
import { Component4653 } from '../c46/c4653';

interface Item1550<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1550 { Compact, Expanded, Hidden }

export interface Component1550Props extends BaseProps {
  label?: string;
  initialMode?: Mode1550;
  children?: ReactNode;
}

function computeItems1550(seed: number, size: number): Item1550[] {
  const items: Item1550[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 710) % 997 });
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

export function Component1550({ id, depth, className, onSelect, label = 'Component 1550', initialMode = Mode1550.Compact }: Component1550Props) {
  const [mode, setMode] = useState<Mode1550>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1550(710, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1550.Compact ? Mode1550.Expanded : Mode1550.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1550.Hidden) return null;

  return (
    <section className={classNames('component-1550', className, mode === Mode1550.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1550.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4651 id={id + '-4651'} depth={depth + 1} onSelect={onSelect} />
        <Component4652 id={id + '-4652'} depth={depth + 1} onSelect={onSelect} />
        <Component4653 id={id + '-4653'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
