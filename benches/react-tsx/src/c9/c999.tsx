import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2998 } from '../c29/c2998';
import { Component2999 } from '../c29/c2999';
import { Component3000 } from '../c30/c3000';

interface Item999<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode999 { Compact, Expanded, Hidden }

export interface Component999Props extends BaseProps {
  label?: string;
  initialMode?: Mode999;
  children?: ReactNode;
}

function computeItems999(seed: number, size: number): Item999[] {
  const items: Item999[] = [];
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

export function Component999({ id, depth, className, onSelect, label = 'Component 999', initialMode = Mode999.Compact }: Component999Props) {
  const [mode, setMode] = useState<Mode999>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems999(123, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode999.Compact ? Mode999.Expanded : Mode999.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode999.Hidden) return null;

  return (
    <section className={classNames('component-999', className, mode === Mode999.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode999.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2998 id={id + '-2998'} depth={depth + 1} onSelect={onSelect} />
        <Component2999 id={id + '-2999'} depth={depth + 1} onSelect={onSelect} />
        <Component3000 id={id + '-3000'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
