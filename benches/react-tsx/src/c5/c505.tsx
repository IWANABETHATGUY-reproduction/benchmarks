import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1516 } from '../c15/c1516';
import { Component1517 } from '../c15/c1517';
import { Component1518 } from '../c15/c1518';

interface Item505<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode505 { Compact, Expanded, Hidden }

export interface Component505Props extends BaseProps {
  label?: string;
  initialMode?: Mode505;
  children?: ReactNode;
}

function computeItems505(seed: number, size: number): Item505[] {
  const items: Item505[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 440) % 997 });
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

export function Component505({ id, depth, className, onSelect, label = 'Component 505', initialMode = Mode505.Compact }: Component505Props) {
  const [mode, setMode] = useState<Mode505>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems505(440, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode505.Compact ? Mode505.Expanded : Mode505.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode505.Hidden) return null;

  return (
    <section className={classNames('component-505', className, mode === Mode505.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode505.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1516 id={id + '-1516'} depth={depth + 1} onSelect={onSelect} />
        <Component1517 id={id + '-1517'} depth={depth + 1} onSelect={onSelect} />
        <Component1518 id={id + '-1518'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
