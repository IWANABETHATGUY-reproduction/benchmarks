import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component376 } from '../c3/c376';
import { Component377 } from '../c3/c377';
import { Component378 } from '../c3/c378';

interface Item125<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode125 { Compact, Expanded, Hidden }

export interface Component125Props extends BaseProps {
  label?: string;
  initialMode?: Mode125;
  children?: ReactNode;
}

function computeItems125(seed: number, size: number): Item125[] {
  const items: Item125[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 408) % 997 });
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

export function Component125({ id, depth, className, onSelect, label = 'Component 125', initialMode = Mode125.Compact }: Component125Props) {
  const [mode, setMode] = useState<Mode125>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems125(408, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode125.Compact ? Mode125.Expanded : Mode125.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode125.Hidden) return null;

  return (
    <section className={classNames('component-125', className, mode === Mode125.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode125.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component376 id={id + '-376'} depth={depth + 1} onSelect={onSelect} />
        <Component377 id={id + '-377'} depth={depth + 1} onSelect={onSelect} />
        <Component378 id={id + '-378'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
