import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2413 } from '../c24/c2413';
import { Component2414 } from '../c24/c2414';
import { Component2415 } from '../c24/c2415';

interface Item804<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode804 { Compact, Expanded, Hidden }

export interface Component804Props extends BaseProps {
  label?: string;
  initialMode?: Mode804;
  children?: ReactNode;
}

function computeItems804(seed: number, size: number): Item804[] {
  const items: Item804[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 288) % 997 });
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

export function Component804({ id, depth, className, onSelect, label = 'Component 804', initialMode = Mode804.Compact }: Component804Props) {
  const [mode, setMode] = useState<Mode804>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems804(288, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode804.Compact ? Mode804.Expanded : Mode804.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode804.Hidden) return null;

  return (
    <section className={classNames('component-804', className, mode === Mode804.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode804.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2413 id={id + '-2413'} depth={depth + 1} onSelect={onSelect} />
        <Component2414 id={id + '-2414'} depth={depth + 1} onSelect={onSelect} />
        <Component2415 id={id + '-2415'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
