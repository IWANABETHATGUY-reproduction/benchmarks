import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4531 } from '../c45/c4531';
import { Component4532 } from '../c45/c4532';
import { Component4533 } from '../c45/c4533';

interface Item1510<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1510 { Compact, Expanded, Hidden }

export interface Component1510Props extends BaseProps {
  label?: string;
  initialMode?: Mode1510;
  children?: ReactNode;
}

function computeItems1510(seed: number, size: number): Item1510[] {
  const items: Item1510[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 96) % 997 });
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

export function Component1510({ id, depth, className, onSelect, label = 'Component 1510', initialMode = Mode1510.Compact }: Component1510Props) {
  const [mode, setMode] = useState<Mode1510>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1510(96, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1510.Compact ? Mode1510.Expanded : Mode1510.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1510.Hidden) return null;

  return (
    <section className={classNames('component-1510', className, mode === Mode1510.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1510.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4531 id={id + '-4531'} depth={depth + 1} onSelect={onSelect} />
        <Component4532 id={id + '-4532'} depth={depth + 1} onSelect={onSelect} />
        <Component4533 id={id + '-4533'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
