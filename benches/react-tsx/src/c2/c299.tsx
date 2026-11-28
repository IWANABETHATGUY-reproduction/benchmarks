import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component898 } from '../c8/c898';
import { Component899 } from '../c8/c899';
import { Component900 } from '../c9/c900';

interface Item299<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode299 { Compact, Expanded, Hidden }

export interface Component299Props extends BaseProps {
  label?: string;
  initialMode?: Mode299;
  children?: ReactNode;
}

function computeItems299(seed: number, size: number): Item299[] {
  const items: Item299[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 392) % 997 });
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

export function Component299({ id, depth, className, onSelect, label = 'Component 299', initialMode = Mode299.Compact }: Component299Props) {
  const [mode, setMode] = useState<Mode299>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems299(392, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode299.Compact ? Mode299.Expanded : Mode299.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode299.Hidden) return null;

  return (
    <section className={classNames('component-299', className, mode === Mode299.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode299.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component898 id={id + '-898'} depth={depth + 1} onSelect={onSelect} />
        <Component899 id={id + '-899'} depth={depth + 1} onSelect={onSelect} />
        <Component900 id={id + '-900'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
