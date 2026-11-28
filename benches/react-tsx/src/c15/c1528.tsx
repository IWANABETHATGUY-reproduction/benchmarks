import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4585 } from '../c45/c4585';
import { Component4586 } from '../c45/c4586';
import { Component4587 } from '../c45/c4587';

interface Item1528<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1528 { Compact, Expanded, Hidden }

export interface Component1528Props extends BaseProps {
  label?: string;
  initialMode?: Mode1528;
  children?: ReactNode;
}

function computeItems1528(seed: number, size: number): Item1528[] {
  const items: Item1528[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 588) % 997 });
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

export function Component1528({ id, depth, className, onSelect, label = 'Component 1528', initialMode = Mode1528.Compact }: Component1528Props) {
  const [mode, setMode] = useState<Mode1528>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1528(588, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1528.Compact ? Mode1528.Expanded : Mode1528.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1528.Hidden) return null;

  return (
    <section className={classNames('component-1528', className, mode === Mode1528.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1528.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4585 id={id + '-4585'} depth={depth + 1} onSelect={onSelect} />
        <Component4586 id={id + '-4586'} depth={depth + 1} onSelect={onSelect} />
        <Component4587 id={id + '-4587'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
