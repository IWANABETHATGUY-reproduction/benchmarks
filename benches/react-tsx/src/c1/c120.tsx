import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component361 } from '../c3/c361';
import { Component362 } from '../c3/c362';
import { Component363 } from '../c3/c363';

interface Item120<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode120 { Compact, Expanded, Hidden }

export interface Component120Props extends BaseProps {
  label?: string;
  initialMode?: Mode120;
  children?: ReactNode;
}

function computeItems120(seed: number, size: number): Item120[] {
  const items: Item120[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 795) % 997 });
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

export function Component120({ id, depth, className, onSelect, label = 'Component 120', initialMode = Mode120.Compact }: Component120Props) {
  const [mode, setMode] = useState<Mode120>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems120(795, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode120.Compact ? Mode120.Expanded : Mode120.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode120.Hidden) return null;

  return (
    <section className={classNames('component-120', className, mode === Mode120.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode120.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component361 id={id + '-361'} depth={depth + 1} onSelect={onSelect} />
        <Component362 id={id + '-362'} depth={depth + 1} onSelect={onSelect} />
        <Component363 id={id + '-363'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
