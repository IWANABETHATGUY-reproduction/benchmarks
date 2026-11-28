import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1696 } from '../c16/c1696';
import { Component1697 } from '../c16/c1697';
import { Component1698 } from '../c16/c1698';

interface Item565<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode565 { Compact, Expanded, Hidden }

export interface Component565Props extends BaseProps {
  label?: string;
  initialMode?: Mode565;
  children?: ReactNode;
}

function computeItems565(seed: number, size: number): Item565[] {
  const items: Item565[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 972) % 997 });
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

export function Component565({ id, depth, className, onSelect, label = 'Component 565', initialMode = Mode565.Compact }: Component565Props) {
  const [mode, setMode] = useState<Mode565>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems565(972, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode565.Compact ? Mode565.Expanded : Mode565.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode565.Hidden) return null;

  return (
    <section className={classNames('component-565', className, mode === Mode565.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode565.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1696 id={id + '-1696'} depth={depth + 1} onSelect={onSelect} />
        <Component1697 id={id + '-1697'} depth={depth + 1} onSelect={onSelect} />
        <Component1698 id={id + '-1698'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
