import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1816 } from '../c18/c1816';
import { Component1817 } from '../c18/c1817';
import { Component1818 } from '../c18/c1818';

interface Item605<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode605 { Compact, Expanded, Hidden }

export interface Component605Props extends BaseProps {
  label?: string;
  initialMode?: Mode605;
  children?: ReactNode;
}

function computeItems605(seed: number, size: number): Item605[] {
  const items: Item605[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 123) % 997 });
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

export function Component605({ id, depth, className, onSelect, label = 'Component 605', initialMode = Mode605.Compact }: Component605Props) {
  const [mode, setMode] = useState<Mode605>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems605(123, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode605.Compact ? Mode605.Expanded : Mode605.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode605.Hidden) return null;

  return (
    <section className={classNames('component-605', className, mode === Mode605.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode605.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1816 id={id + '-1816'} depth={depth + 1} onSelect={onSelect} />
        <Component1817 id={id + '-1817'} depth={depth + 1} onSelect={onSelect} />
        <Component1818 id={id + '-1818'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
