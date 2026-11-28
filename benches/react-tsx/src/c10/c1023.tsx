import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3070 } from '../c30/c3070';
import { Component3071 } from '../c30/c3071';
import { Component3072 } from '../c30/c3072';

interface Item1023<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1023 { Compact, Expanded, Hidden }

export interface Component1023Props extends BaseProps {
  label?: string;
  initialMode?: Mode1023;
  children?: ReactNode;
}

function computeItems1023(seed: number, size: number): Item1023[] {
  const items: Item1023[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 564) % 997 });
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

export function Component1023({ id, depth, className, onSelect, label = 'Component 1023', initialMode = Mode1023.Compact }: Component1023Props) {
  const [mode, setMode] = useState<Mode1023>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1023(564, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1023.Compact ? Mode1023.Expanded : Mode1023.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1023.Hidden) return null;

  return (
    <section className={classNames('component-1023', className, mode === Mode1023.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1023.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3070 id={id + '-3070'} depth={depth + 1} onSelect={onSelect} />
        <Component3071 id={id + '-3071'} depth={depth + 1} onSelect={onSelect} />
        <Component3072 id={id + '-3072'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
