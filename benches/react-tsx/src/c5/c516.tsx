import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1549 } from '../c15/c1549';
import { Component1550 } from '../c15/c1550';
import { Component1551 } from '../c15/c1551';

interface Item516<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode516 { Compact, Expanded, Hidden }

export interface Component516Props extends BaseProps {
  label?: string;
  initialMode?: Mode516;
  children?: ReactNode;
}

function computeItems516(seed: number, size: number): Item516[] {
  const items: Item516[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 640) % 997 });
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

export function Component516({ id, depth, className, onSelect, label = 'Component 516', initialMode = Mode516.Compact }: Component516Props) {
  const [mode, setMode] = useState<Mode516>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems516(640, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode516.Compact ? Mode516.Expanded : Mode516.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode516.Hidden) return null;

  return (
    <section className={classNames('component-516', className, mode === Mode516.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode516.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1549 id={id + '-1549'} depth={depth + 1} onSelect={onSelect} />
        <Component1550 id={id + '-1550'} depth={depth + 1} onSelect={onSelect} />
        <Component1551 id={id + '-1551'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
