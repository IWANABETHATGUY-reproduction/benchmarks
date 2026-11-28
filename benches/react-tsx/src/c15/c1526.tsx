import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4579 } from '../c45/c4579';
import { Component4580 } from '../c45/c4580';
import { Component4581 } from '../c45/c4581';

interface Item1526<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1526 { Compact, Expanded, Hidden }

export interface Component1526Props extends BaseProps {
  label?: string;
  initialMode?: Mode1526;
  children?: ReactNode;
}

function computeItems1526(seed: number, size: number): Item1526[] {
  const items: Item1526[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 216) % 997 });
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

export function Component1526({ id, depth, className, onSelect, label = 'Component 1526', initialMode = Mode1526.Compact }: Component1526Props) {
  const [mode, setMode] = useState<Mode1526>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1526(216, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1526.Compact ? Mode1526.Expanded : Mode1526.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1526.Hidden) return null;

  return (
    <section className={classNames('component-1526', className, mode === Mode1526.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1526.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4579 id={id + '-4579'} depth={depth + 1} onSelect={onSelect} />
        <Component4580 id={id + '-4580'} depth={depth + 1} onSelect={onSelect} />
        <Component4581 id={id + '-4581'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
