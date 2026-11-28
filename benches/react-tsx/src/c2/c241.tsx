import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component724 } from '../c7/c724';
import { Component725 } from '../c7/c725';
import { Component726 } from '../c7/c726';

interface Item241<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode241 { Compact, Expanded, Hidden }

export interface Component241Props extends BaseProps {
  label?: string;
  initialMode?: Mode241;
  children?: ReactNode;
}

function computeItems241(seed: number, size: number): Item241[] {
  const items: Item241[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 14) % 997 });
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

export function Component241({ id, depth, className, onSelect, label = 'Component 241', initialMode = Mode241.Compact }: Component241Props) {
  const [mode, setMode] = useState<Mode241>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems241(14, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode241.Compact ? Mode241.Expanded : Mode241.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode241.Hidden) return null;

  return (
    <section className={classNames('component-241', className, mode === Mode241.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode241.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component724 id={id + '-724'} depth={depth + 1} onSelect={onSelect} />
        <Component725 id={id + '-725'} depth={depth + 1} onSelect={onSelect} />
        <Component726 id={id + '-726'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
