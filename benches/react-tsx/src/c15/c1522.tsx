import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4567 } from '../c45/c4567';
import { Component4568 } from '../c45/c4568';
import { Component4569 } from '../c45/c4569';

interface Item1522<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1522 { Compact, Expanded, Hidden }

export interface Component1522Props extends BaseProps {
  label?: string;
  initialMode?: Mode1522;
  children?: ReactNode;
}

function computeItems1522(seed: number, size: number): Item1522[] {
  const items: Item1522[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 338) % 997 });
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

export function Component1522({ id, depth, className, onSelect, label = 'Component 1522', initialMode = Mode1522.Compact }: Component1522Props) {
  const [mode, setMode] = useState<Mode1522>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1522(338, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1522.Compact ? Mode1522.Expanded : Mode1522.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1522.Hidden) return null;

  return (
    <section className={classNames('component-1522', className, mode === Mode1522.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1522.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4567 id={id + '-4567'} depth={depth + 1} onSelect={onSelect} />
        <Component4568 id={id + '-4568'} depth={depth + 1} onSelect={onSelect} />
        <Component4569 id={id + '-4569'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
