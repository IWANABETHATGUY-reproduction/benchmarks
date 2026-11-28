import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component379 } from '../c3/c379';
import { Component380 } from '../c3/c380';
import { Component381 } from '../c3/c381';

interface Item126<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode126 { Compact, Expanded, Hidden }

export interface Component126Props extends BaseProps {
  label?: string;
  initialMode?: Mode126;
  children?: ReactNode;
}

function computeItems126(seed: number, size: number): Item126[] {
  const items: Item126[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 542) % 997 });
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

export function Component126({ id, depth, className, onSelect, label = 'Component 126', initialMode = Mode126.Compact }: Component126Props) {
  const [mode, setMode] = useState<Mode126>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems126(542, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode126.Compact ? Mode126.Expanded : Mode126.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode126.Hidden) return null;

  return (
    <section className={classNames('component-126', className, mode === Mode126.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode126.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component379 id={id + '-379'} depth={depth + 1} onSelect={onSelect} />
        <Component380 id={id + '-380'} depth={depth + 1} onSelect={onSelect} />
        <Component381 id={id + '-381'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
