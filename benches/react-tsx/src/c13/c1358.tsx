import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4075 } from '../c40/c4075';
import { Component4076 } from '../c40/c4076';
import { Component4077 } from '../c40/c4077';

interface Item1358<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1358 { Compact, Expanded, Hidden }

export interface Component1358Props extends BaseProps {
  label?: string;
  initialMode?: Mode1358;
  children?: ReactNode;
}

function computeItems1358(seed: number, size: number): Item1358[] {
  const items: Item1358[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 319) % 997 });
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

export function Component1358({ id, depth, className, onSelect, label = 'Component 1358', initialMode = Mode1358.Compact }: Component1358Props) {
  const [mode, setMode] = useState<Mode1358>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1358(319, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1358.Compact ? Mode1358.Expanded : Mode1358.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1358.Hidden) return null;

  return (
    <section className={classNames('component-1358', className, mode === Mode1358.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1358.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4075 id={id + '-4075'} depth={depth + 1} onSelect={onSelect} />
        <Component4076 id={id + '-4076'} depth={depth + 1} onSelect={onSelect} />
        <Component4077 id={id + '-4077'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
