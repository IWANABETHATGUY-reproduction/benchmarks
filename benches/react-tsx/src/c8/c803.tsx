import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2410 } from '../c24/c2410';
import { Component2411 } from '../c24/c2411';
import { Component2412 } from '../c24/c2412';

interface Item803<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode803 { Compact, Expanded, Hidden }

export interface Component803Props extends BaseProps {
  label?: string;
  initialMode?: Mode803;
  children?: ReactNode;
}

function computeItems803(seed: number, size: number): Item803[] {
  const items: Item803[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 359) % 997 });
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

export function Component803({ id, depth, className, onSelect, label = 'Component 803', initialMode = Mode803.Compact }: Component803Props) {
  const [mode, setMode] = useState<Mode803>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems803(359, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode803.Compact ? Mode803.Expanded : Mode803.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode803.Hidden) return null;

  return (
    <section className={classNames('component-803', className, mode === Mode803.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode803.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2410 id={id + '-2410'} depth={depth + 1} onSelect={onSelect} />
        <Component2411 id={id + '-2411'} depth={depth + 1} onSelect={onSelect} />
        <Component2412 id={id + '-2412'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
