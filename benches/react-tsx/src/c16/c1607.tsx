import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4822 } from '../c48/c4822';
import { Component4823 } from '../c48/c4823';
import { Component4824 } from '../c48/c4824';

interface Item1607<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1607 { Compact, Expanded, Hidden }

export interface Component1607Props extends BaseProps {
  label?: string;
  initialMode?: Mode1607;
  children?: ReactNode;
}

function computeItems1607(seed: number, size: number): Item1607[] {
  const items: Item1607[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 234) % 997 });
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

export function Component1607({ id, depth, className, onSelect, label = 'Component 1607', initialMode = Mode1607.Compact }: Component1607Props) {
  const [mode, setMode] = useState<Mode1607>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1607(234, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1607.Compact ? Mode1607.Expanded : Mode1607.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1607.Hidden) return null;

  return (
    <section className={classNames('component-1607', className, mode === Mode1607.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1607.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4822 id={id + '-4822'} depth={depth + 1} onSelect={onSelect} />
        <Component4823 id={id + '-4823'} depth={depth + 1} onSelect={onSelect} />
        <Component4824 id={id + '-4824'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
