import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4516 } from '../c45/c4516';
import { Component4517 } from '../c45/c4517';
import { Component4518 } from '../c45/c4518';

interface Item1505<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1505 { Compact, Expanded, Hidden }

export interface Component1505Props extends BaseProps {
  label?: string;
  initialMode?: Mode1505;
  children?: ReactNode;
}

function computeItems1505(seed: number, size: number): Item1505[] {
  const items: Item1505[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 302) % 997 });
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

export function Component1505({ id, depth, className, onSelect, label = 'Component 1505', initialMode = Mode1505.Compact }: Component1505Props) {
  const [mode, setMode] = useState<Mode1505>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1505(302, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1505.Compact ? Mode1505.Expanded : Mode1505.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1505.Hidden) return null;

  return (
    <section className={classNames('component-1505', className, mode === Mode1505.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1505.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4516 id={id + '-4516'} depth={depth + 1} onSelect={onSelect} />
        <Component4517 id={id + '-4517'} depth={depth + 1} onSelect={onSelect} />
        <Component4518 id={id + '-4518'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
