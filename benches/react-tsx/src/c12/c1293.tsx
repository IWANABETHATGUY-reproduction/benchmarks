import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3880 } from '../c38/c3880';
import { Component3881 } from '../c38/c3881';
import { Component3882 } from '../c38/c3882';

interface Item1293<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1293 { Compact, Expanded, Hidden }

export interface Component1293Props extends BaseProps {
  label?: string;
  initialMode?: Mode1293;
  children?: ReactNode;
}

function computeItems1293(seed: number, size: number): Item1293[] {
  const items: Item1293[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 139) % 997 });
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

export function Component1293({ id, depth, className, onSelect, label = 'Component 1293', initialMode = Mode1293.Compact }: Component1293Props) {
  const [mode, setMode] = useState<Mode1293>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1293(139, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1293.Compact ? Mode1293.Expanded : Mode1293.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1293.Hidden) return null;

  return (
    <section className={classNames('component-1293', className, mode === Mode1293.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1293.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3880 id={id + '-3880'} depth={depth + 1} onSelect={onSelect} />
        <Component3881 id={id + '-3881'} depth={depth + 1} onSelect={onSelect} />
        <Component3882 id={id + '-3882'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
