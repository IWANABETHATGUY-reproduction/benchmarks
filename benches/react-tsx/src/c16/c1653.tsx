import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4960 } from '../c49/c4960';
import { Component4961 } from '../c49/c4961';
import { Component4962 } from '../c49/c4962';

interface Item1653<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1653 { Compact, Expanded, Hidden }

export interface Component1653Props extends BaseProps {
  label?: string;
  initialMode?: Mode1653;
  children?: ReactNode;
}

function computeItems1653(seed: number, size: number): Item1653[] {
  const items: Item1653[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 987) % 997 });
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

export function Component1653({ id, depth, className, onSelect, label = 'Component 1653', initialMode = Mode1653.Compact }: Component1653Props) {
  const [mode, setMode] = useState<Mode1653>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1653(987, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1653.Compact ? Mode1653.Expanded : Mode1653.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1653.Hidden) return null;

  return (
    <section className={classNames('component-1653', className, mode === Mode1653.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1653.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4960 id={id + '-4960'} depth={depth + 1} onSelect={onSelect} />
        <Component4961 id={id + '-4961'} depth={depth + 1} onSelect={onSelect} />
        <Component4962 id={id + '-4962'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
