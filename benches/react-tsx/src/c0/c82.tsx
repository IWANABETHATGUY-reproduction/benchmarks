import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component247 } from '../c2/c247';
import { Component248 } from '../c2/c248';
import { Component249 } from '../c2/c249';

interface Item82<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode82 { Compact, Expanded, Hidden }

export interface Component82Props extends BaseProps {
  label?: string;
  initialMode?: Mode82;
  children?: ReactNode;
}

function computeItems82(seed: number, size: number): Item82[] {
  const items: Item82[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 531) % 997 });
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

export function Component82({ id, depth, className, onSelect, label = 'Component 82', initialMode = Mode82.Compact }: Component82Props) {
  const [mode, setMode] = useState<Mode82>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems82(531, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode82.Compact ? Mode82.Expanded : Mode82.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode82.Hidden) return null;

  return (
    <section className={classNames('component-82', className, mode === Mode82.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode82.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component247 id={id + '-247'} depth={depth + 1} onSelect={onSelect} />
        <Component248 id={id + '-248'} depth={depth + 1} onSelect={onSelect} />
        <Component249 id={id + '-249'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
