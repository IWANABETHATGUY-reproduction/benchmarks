import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1363 } from '../c13/c1363';
import { Component1364 } from '../c13/c1364';
import { Component1365 } from '../c13/c1365';

interface Item454<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode454 { Compact, Expanded, Hidden }

export interface Component454Props extends BaseProps {
  label?: string;
  initialMode?: Mode454;
  children?: ReactNode;
}

function computeItems454(seed: number, size: number): Item454[] {
  const items: Item454[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 505) % 997 });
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

export function Component454({ id, depth, className, onSelect, label = 'Component 454', initialMode = Mode454.Compact }: Component454Props) {
  const [mode, setMode] = useState<Mode454>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems454(505, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode454.Compact ? Mode454.Expanded : Mode454.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode454.Hidden) return null;

  return (
    <section className={classNames('component-454', className, mode === Mode454.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode454.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1363 id={id + '-1363'} depth={depth + 1} onSelect={onSelect} />
        <Component1364 id={id + '-1364'} depth={depth + 1} onSelect={onSelect} />
        <Component1365 id={id + '-1365'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
