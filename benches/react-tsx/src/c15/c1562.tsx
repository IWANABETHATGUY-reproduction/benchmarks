import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4687 } from '../c46/c4687';
import { Component4688 } from '../c46/c4688';
import { Component4689 } from '../c46/c4689';

interface Item1562<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1562 { Compact, Expanded, Hidden }

export interface Component1562Props extends BaseProps {
  label?: string;
  initialMode?: Mode1562;
  children?: ReactNode;
}

function computeItems1562(seed: number, size: number): Item1562[] {
  const items: Item1562[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 424) % 997 });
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

export function Component1562({ id, depth, className, onSelect, label = 'Component 1562', initialMode = Mode1562.Compact }: Component1562Props) {
  const [mode, setMode] = useState<Mode1562>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1562(424, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1562.Compact ? Mode1562.Expanded : Mode1562.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1562.Hidden) return null;

  return (
    <section className={classNames('component-1562', className, mode === Mode1562.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1562.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4687 id={id + '-4687'} depth={depth + 1} onSelect={onSelect} />
        <Component4688 id={id + '-4688'} depth={depth + 1} onSelect={onSelect} />
        <Component4689 id={id + '-4689'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
