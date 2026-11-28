import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4366 } from '../c43/c4366';
import { Component4367 } from '../c43/c4367';
import { Component4368 } from '../c43/c4368';

interface Item1455<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1455 { Compact, Expanded, Hidden }

export interface Component1455Props extends BaseProps {
  label?: string;
  initialMode?: Mode1455;
  children?: ReactNode;
}

function computeItems1455(seed: number, size: number): Item1455[] {
  const items: Item1455[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 553) % 997 });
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

export function Component1455({ id, depth, className, onSelect, label = 'Component 1455', initialMode = Mode1455.Compact }: Component1455Props) {
  const [mode, setMode] = useState<Mode1455>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1455(553, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1455.Compact ? Mode1455.Expanded : Mode1455.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1455.Hidden) return null;

  return (
    <section className={classNames('component-1455', className, mode === Mode1455.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1455.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4366 id={id + '-4366'} depth={depth + 1} onSelect={onSelect} />
        <Component4367 id={id + '-4367'} depth={depth + 1} onSelect={onSelect} />
        <Component4368 id={id + '-4368'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
