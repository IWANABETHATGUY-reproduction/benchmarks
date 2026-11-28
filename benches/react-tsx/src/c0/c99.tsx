import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component298 } from '../c2/c298';
import { Component299 } from '../c2/c299';
import { Component300 } from '../c3/c300';

interface Item99<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode99 { Compact, Expanded, Hidden }

export interface Component99Props extends BaseProps {
  label?: string;
  initialMode?: Mode99;
  children?: ReactNode;
}

function computeItems99(seed: number, size: number): Item99[] {
  const items: Item99[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 675) % 997 });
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

export function Component99({ id, depth, className, onSelect, label = 'Component 99', initialMode = Mode99.Compact }: Component99Props) {
  const [mode, setMode] = useState<Mode99>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems99(675, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode99.Compact ? Mode99.Expanded : Mode99.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode99.Hidden) return null;

  return (
    <section className={classNames('component-99', className, mode === Mode99.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode99.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component298 id={id + '-298'} depth={depth + 1} onSelect={onSelect} />
        <Component299 id={id + '-299'} depth={depth + 1} onSelect={onSelect} />
        <Component300 id={id + '-300'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
