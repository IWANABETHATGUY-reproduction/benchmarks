import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1432 } from '../c14/c1432';
import { Component1433 } from '../c14/c1433';
import { Component1434 } from '../c14/c1434';

interface Item477<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode477 { Compact, Expanded, Hidden }

export interface Component477Props extends BaseProps {
  label?: string;
  initialMode?: Mode477;
  children?: ReactNode;
}

function computeItems477(seed: number, size: number): Item477[] {
  const items: Item477[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 53) % 997 });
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

export function Component477({ id, depth, className, onSelect, label = 'Component 477', initialMode = Mode477.Compact }: Component477Props) {
  const [mode, setMode] = useState<Mode477>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems477(53, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode477.Compact ? Mode477.Expanded : Mode477.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode477.Hidden) return null;

  return (
    <section className={classNames('component-477', className, mode === Mode477.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode477.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1432 id={id + '-1432'} depth={depth + 1} onSelect={onSelect} />
        <Component1433 id={id + '-1433'} depth={depth + 1} onSelect={onSelect} />
        <Component1434 id={id + '-1434'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
