import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component805 } from '../c8/c805';
import { Component806 } from '../c8/c806';
import { Component807 } from '../c8/c807';

interface Item268<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode268 { Compact, Expanded, Hidden }

export interface Component268Props extends BaseProps {
  label?: string;
  initialMode?: Mode268;
  children?: ReactNode;
}

function computeItems268(seed: number, size: number): Item268[] {
  const items: Item268[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 144) % 997 });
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

export function Component268({ id, depth, className, onSelect, label = 'Component 268', initialMode = Mode268.Compact }: Component268Props) {
  const [mode, setMode] = useState<Mode268>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems268(144, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode268.Compact ? Mode268.Expanded : Mode268.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode268.Hidden) return null;

  return (
    <section className={classNames('component-268', className, mode === Mode268.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode268.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component805 id={id + '-805'} depth={depth + 1} onSelect={onSelect} />
        <Component806 id={id + '-806'} depth={depth + 1} onSelect={onSelect} />
        <Component807 id={id + '-807'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
