import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component343 } from '../c3/c343';
import { Component344 } from '../c3/c344';
import { Component345 } from '../c3/c345';

interface Item114<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode114 { Compact, Expanded, Hidden }

export interface Component114Props extends BaseProps {
  label?: string;
  initialMode?: Mode114;
  children?: ReactNode;
}

function computeItems114(seed: number, size: number): Item114[] {
  const items: Item114[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 329) % 997 });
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

export function Component114({ id, depth, className, onSelect, label = 'Component 114', initialMode = Mode114.Compact }: Component114Props) {
  const [mode, setMode] = useState<Mode114>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems114(329, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode114.Compact ? Mode114.Expanded : Mode114.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode114.Hidden) return null;

  return (
    <section className={classNames('component-114', className, mode === Mode114.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode114.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component343 id={id + '-343'} depth={depth + 1} onSelect={onSelect} />
        <Component344 id={id + '-344'} depth={depth + 1} onSelect={onSelect} />
        <Component345 id={id + '-345'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
