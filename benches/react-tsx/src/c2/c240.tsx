import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component721 } from '../c7/c721';
import { Component722 } from '../c7/c722';
import { Component723 } from '../c7/c723';

interface Item240<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode240 { Compact, Expanded, Hidden }

export interface Component240Props extends BaseProps {
  label?: string;
  initialMode?: Mode240;
  children?: ReactNode;
}

function computeItems240(seed: number, size: number): Item240[] {
  const items: Item240[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 375) % 997 });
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

export function Component240({ id, depth, className, onSelect, label = 'Component 240', initialMode = Mode240.Compact }: Component240Props) {
  const [mode, setMode] = useState<Mode240>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems240(375, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode240.Compact ? Mode240.Expanded : Mode240.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode240.Hidden) return null;

  return (
    <section className={classNames('component-240', className, mode === Mode240.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode240.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component721 id={id + '-721'} depth={depth + 1} onSelect={onSelect} />
        <Component722 id={id + '-722'} depth={depth + 1} onSelect={onSelect} />
        <Component723 id={id + '-723'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
