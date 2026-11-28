import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2362 } from '../c23/c2362';
import { Component2363 } from '../c23/c2363';
import { Component2364 } from '../c23/c2364';

interface Item787<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode787 { Compact, Expanded, Hidden }

export interface Component787Props extends BaseProps {
  label?: string;
  initialMode?: Mode787;
  children?: ReactNode;
}

function computeItems787(seed: number, size: number): Item787[] {
  const items: Item787[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 802) % 997 });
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

export function Component787({ id, depth, className, onSelect, label = 'Component 787', initialMode = Mode787.Compact }: Component787Props) {
  const [mode, setMode] = useState<Mode787>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems787(802, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode787.Compact ? Mode787.Expanded : Mode787.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode787.Hidden) return null;

  return (
    <section className={classNames('component-787', className, mode === Mode787.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode787.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2362 id={id + '-2362'} depth={depth + 1} onSelect={onSelect} />
        <Component2363 id={id + '-2363'} depth={depth + 1} onSelect={onSelect} />
        <Component2364 id={id + '-2364'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
