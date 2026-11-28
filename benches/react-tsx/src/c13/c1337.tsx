import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4012 } from '../c40/c4012';
import { Component4013 } from '../c40/c4013';
import { Component4014 } from '../c40/c4014';

interface Item1337<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1337 { Compact, Expanded, Hidden }

export interface Component1337Props extends BaseProps {
  label?: string;
  initialMode?: Mode1337;
  children?: ReactNode;
}

function computeItems1337(seed: number, size: number): Item1337[] {
  const items: Item1337[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 482) % 997 });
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

export function Component1337({ id, depth, className, onSelect, label = 'Component 1337', initialMode = Mode1337.Compact }: Component1337Props) {
  const [mode, setMode] = useState<Mode1337>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1337(482, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1337.Compact ? Mode1337.Expanded : Mode1337.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1337.Hidden) return null;

  return (
    <section className={classNames('component-1337', className, mode === Mode1337.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1337.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4012 id={id + '-4012'} depth={depth + 1} onSelect={onSelect} />
        <Component4013 id={id + '-4013'} depth={depth + 1} onSelect={onSelect} />
        <Component4014 id={id + '-4014'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
