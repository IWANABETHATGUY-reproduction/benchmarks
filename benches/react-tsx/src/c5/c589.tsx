import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1768 } from '../c17/c1768';
import { Component1769 } from '../c17/c1769';
import { Component1770 } from '../c17/c1770';

interface Item589<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode589 { Compact, Expanded, Hidden }

export interface Component589Props extends BaseProps {
  label?: string;
  initialMode?: Mode589;
  children?: ReactNode;
}

function computeItems589(seed: number, size: number): Item589[] {
  const items: Item589[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 422) % 997 });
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

export function Component589({ id, depth, className, onSelect, label = 'Component 589', initialMode = Mode589.Compact }: Component589Props) {
  const [mode, setMode] = useState<Mode589>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems589(422, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode589.Compact ? Mode589.Expanded : Mode589.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode589.Hidden) return null;

  return (
    <section className={classNames('component-589', className, mode === Mode589.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode589.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1768 id={id + '-1768'} depth={depth + 1} onSelect={onSelect} />
        <Component1769 id={id + '-1769'} depth={depth + 1} onSelect={onSelect} />
        <Component1770 id={id + '-1770'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
