import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1735 } from '../c17/c1735';
import { Component1736 } from '../c17/c1736';
import { Component1737 } from '../c17/c1737';

interface Item578<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode578 { Compact, Expanded, Hidden }

export interface Component578Props extends BaseProps {
  label?: string;
  initialMode?: Mode578;
  children?: ReactNode;
}

function computeItems578(seed: number, size: number): Item578[] {
  const items: Item578[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 360) % 997 });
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

export function Component578({ id, depth, className, onSelect, label = 'Component 578', initialMode = Mode578.Compact }: Component578Props) {
  const [mode, setMode] = useState<Mode578>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems578(360, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode578.Compact ? Mode578.Expanded : Mode578.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode578.Hidden) return null;

  return (
    <section className={classNames('component-578', className, mode === Mode578.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode578.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1735 id={id + '-1735'} depth={depth + 1} onSelect={onSelect} />
        <Component1736 id={id + '-1736'} depth={depth + 1} onSelect={onSelect} />
        <Component1737 id={id + '-1737'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
