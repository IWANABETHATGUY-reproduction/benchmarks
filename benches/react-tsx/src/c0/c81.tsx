import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component244 } from '../c2/c244';
import { Component245 } from '../c2/c245';
import { Component246 } from '../c2/c246';

interface Item81<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode81 { Compact, Expanded, Hidden }

export interface Component81Props extends BaseProps {
  label?: string;
  initialMode?: Mode81;
  children?: ReactNode;
}

function computeItems81(seed: number, size: number): Item81[] {
  const items: Item81[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 509) % 997 });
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

export function Component81({ id, depth, className, onSelect, label = 'Component 81', initialMode = Mode81.Compact }: Component81Props) {
  const [mode, setMode] = useState<Mode81>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems81(509, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode81.Compact ? Mode81.Expanded : Mode81.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode81.Hidden) return null;

  return (
    <section className={classNames('component-81', className, mode === Mode81.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode81.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component244 id={id + '-244'} depth={depth + 1} onSelect={onSelect} />
        <Component245 id={id + '-245'} depth={depth + 1} onSelect={onSelect} />
        <Component246 id={id + '-246'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
