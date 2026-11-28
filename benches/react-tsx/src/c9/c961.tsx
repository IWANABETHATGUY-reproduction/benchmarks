import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2884 } from '../c28/c2884';
import { Component2885 } from '../c28/c2885';
import { Component2886 } from '../c28/c2886';

interface Item961<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode961 { Compact, Expanded, Hidden }

export interface Component961Props extends BaseProps {
  label?: string;
  initialMode?: Mode961;
  children?: ReactNode;
}

function computeItems961(seed: number, size: number): Item961[] {
  const items: Item961[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 812) % 997 });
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

export function Component961({ id, depth, className, onSelect, label = 'Component 961', initialMode = Mode961.Compact }: Component961Props) {
  const [mode, setMode] = useState<Mode961>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems961(812, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode961.Compact ? Mode961.Expanded : Mode961.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode961.Hidden) return null;

  return (
    <section className={classNames('component-961', className, mode === Mode961.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode961.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2884 id={id + '-2884'} depth={depth + 1} onSelect={onSelect} />
        <Component2885 id={id + '-2885'} depth={depth + 1} onSelect={onSelect} />
        <Component2886 id={id + '-2886'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
