import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3088 } from '../c30/c3088';
import { Component3089 } from '../c30/c3089';
import { Component3090 } from '../c30/c3090';

interface Item1029<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1029 { Compact, Expanded, Hidden }

export interface Component1029Props extends BaseProps {
  label?: string;
  initialMode?: Mode1029;
  children?: ReactNode;
}

function computeItems1029(seed: number, size: number): Item1029[] {
  const items: Item1029[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 896) % 997 });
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

export function Component1029({ id, depth, className, onSelect, label = 'Component 1029', initialMode = Mode1029.Compact }: Component1029Props) {
  const [mode, setMode] = useState<Mode1029>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1029(896, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1029.Compact ? Mode1029.Expanded : Mode1029.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1029.Hidden) return null;

  return (
    <section className={classNames('component-1029', className, mode === Mode1029.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1029.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3088 id={id + '-3088'} depth={depth + 1} onSelect={onSelect} />
        <Component3089 id={id + '-3089'} depth={depth + 1} onSelect={onSelect} />
        <Component3090 id={id + '-3090'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
