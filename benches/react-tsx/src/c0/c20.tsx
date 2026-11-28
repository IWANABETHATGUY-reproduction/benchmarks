import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component61 } from './c61';
import { Component62 } from './c62';
import { Component63 } from './c63';

interface Item20<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode20 { Compact, Expanded, Hidden }

export interface Component20Props extends BaseProps {
  label?: string;
  initialMode?: Mode20;
  children?: ReactNode;
}

function computeItems20(seed: number, size: number): Item20[] {
  const items: Item20[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 285) % 997 });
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

export function Component20({ id, depth, className, onSelect, label = 'Component 20', initialMode = Mode20.Compact }: Component20Props) {
  const [mode, setMode] = useState<Mode20>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems20(285, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode20.Compact ? Mode20.Expanded : Mode20.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode20.Hidden) return null;

  return (
    <section className={classNames('component-20', className, mode === Mode20.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode20.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component61 id={id + '-61'} depth={depth + 1} onSelect={onSelect} />
        <Component62 id={id + '-62'} depth={depth + 1} onSelect={onSelect} />
        <Component63 id={id + '-63'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
