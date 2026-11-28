import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4618 } from '../c46/c4618';
import { Component4619 } from '../c46/c4619';
import { Component4620 } from '../c46/c4620';

interface Item1539<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1539 { Compact, Expanded, Hidden }

export interface Component1539Props extends BaseProps {
  label?: string;
  initialMode?: Mode1539;
  children?: ReactNode;
}

function computeItems1539(seed: number, size: number): Item1539[] {
  const items: Item1539[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 18) % 997 });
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

export function Component1539({ id, depth, className, onSelect, label = 'Component 1539', initialMode = Mode1539.Compact }: Component1539Props) {
  const [mode, setMode] = useState<Mode1539>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1539(18, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1539.Compact ? Mode1539.Expanded : Mode1539.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1539.Hidden) return null;

  return (
    <section className={classNames('component-1539', className, mode === Mode1539.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1539.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4618 id={id + '-4618'} depth={depth + 1} onSelect={onSelect} />
        <Component4619 id={id + '-4619'} depth={depth + 1} onSelect={onSelect} />
        <Component4620 id={id + '-4620'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
