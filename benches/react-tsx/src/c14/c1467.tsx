import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4402 } from '../c44/c4402';
import { Component4403 } from '../c44/c4403';
import { Component4404 } from '../c44/c4404';

interface Item1467<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1467 { Compact, Expanded, Hidden }

export interface Component1467Props extends BaseProps {
  label?: string;
  initialMode?: Mode1467;
  children?: ReactNode;
}

function computeItems1467(seed: number, size: number): Item1467[] {
  const items: Item1467[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 301) % 997 });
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

export function Component1467({ id, depth, className, onSelect, label = 'Component 1467', initialMode = Mode1467.Compact }: Component1467Props) {
  const [mode, setMode] = useState<Mode1467>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1467(301, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1467.Compact ? Mode1467.Expanded : Mode1467.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1467.Hidden) return null;

  return (
    <section className={classNames('component-1467', className, mode === Mode1467.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1467.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4402 id={id + '-4402'} depth={depth + 1} onSelect={onSelect} />
        <Component4403 id={id + '-4403'} depth={depth + 1} onSelect={onSelect} />
        <Component4404 id={id + '-4404'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
