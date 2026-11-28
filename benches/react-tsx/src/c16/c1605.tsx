import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4816 } from '../c48/c4816';
import { Component4817 } from '../c48/c4817';
import { Component4818 } from '../c48/c4818';

interface Item1605<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1605 { Compact, Expanded, Hidden }

export interface Component1605Props extends BaseProps {
  label?: string;
  initialMode?: Mode1605;
  children?: ReactNode;
}

function computeItems1605(seed: number, size: number): Item1605[] {
  const items: Item1605[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 43) % 997 });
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

export function Component1605({ id, depth, className, onSelect, label = 'Component 1605', initialMode = Mode1605.Compact }: Component1605Props) {
  const [mode, setMode] = useState<Mode1605>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1605(43, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1605.Compact ? Mode1605.Expanded : Mode1605.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1605.Hidden) return null;

  return (
    <section className={classNames('component-1605', className, mode === Mode1605.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1605.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4816 id={id + '-4816'} depth={depth + 1} onSelect={onSelect} />
        <Component4817 id={id + '-4817'} depth={depth + 1} onSelect={onSelect} />
        <Component4818 id={id + '-4818'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
