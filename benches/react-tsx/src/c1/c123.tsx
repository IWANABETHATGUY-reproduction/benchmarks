import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component370 } from '../c3/c370';
import { Component371 } from '../c3/c371';
import { Component372 } from '../c3/c372';

interface Item123<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode123 { Compact, Expanded, Hidden }

export interface Component123Props extends BaseProps {
  label?: string;
  initialMode?: Mode123;
  children?: ReactNode;
}

function computeItems123(seed: number, size: number): Item123[] {
  const items: Item123[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 96) % 997 });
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

export function Component123({ id, depth, className, onSelect, label = 'Component 123', initialMode = Mode123.Compact }: Component123Props) {
  const [mode, setMode] = useState<Mode123>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems123(96, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode123.Compact ? Mode123.Expanded : Mode123.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode123.Hidden) return null;

  return (
    <section className={classNames('component-123', className, mode === Mode123.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode123.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component370 id={id + '-370'} depth={depth + 1} onSelect={onSelect} />
        <Component371 id={id + '-371'} depth={depth + 1} onSelect={onSelect} />
        <Component372 id={id + '-372'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
