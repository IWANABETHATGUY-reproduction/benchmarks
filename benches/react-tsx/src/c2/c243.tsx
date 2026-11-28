import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component730 } from '../c7/c730';
import { Component731 } from '../c7/c731';
import { Component732 } from '../c7/c732';

interface Item243<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode243 { Compact, Expanded, Hidden }

export interface Component243Props extends BaseProps {
  label?: string;
  initialMode?: Mode243;
  children?: ReactNode;
}

function computeItems243(seed: number, size: number): Item243[] {
  const items: Item243[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 550) % 997 });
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

export function Component243({ id, depth, className, onSelect, label = 'Component 243', initialMode = Mode243.Compact }: Component243Props) {
  const [mode, setMode] = useState<Mode243>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems243(550, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode243.Compact ? Mode243.Expanded : Mode243.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode243.Hidden) return null;

  return (
    <section className={classNames('component-243', className, mode === Mode243.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode243.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component730 id={id + '-730'} depth={depth + 1} onSelect={onSelect} />
        <Component731 id={id + '-731'} depth={depth + 1} onSelect={onSelect} />
        <Component732 id={id + '-732'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
