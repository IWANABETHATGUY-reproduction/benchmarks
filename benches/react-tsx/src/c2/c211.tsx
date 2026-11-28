import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component634 } from '../c6/c634';
import { Component635 } from '../c6/c635';
import { Component636 } from '../c6/c636';

interface Item211<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode211 { Compact, Expanded, Hidden }

export interface Component211Props extends BaseProps {
  label?: string;
  initialMode?: Mode211;
  children?: ReactNode;
}

function computeItems211(seed: number, size: number): Item211[] {
  const items: Item211[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 541) % 997 });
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

export function Component211({ id, depth, className, onSelect, label = 'Component 211', initialMode = Mode211.Compact }: Component211Props) {
  const [mode, setMode] = useState<Mode211>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems211(541, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode211.Compact ? Mode211.Expanded : Mode211.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode211.Hidden) return null;

  return (
    <section className={classNames('component-211', className, mode === Mode211.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode211.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component634 id={id + '-634'} depth={depth + 1} onSelect={onSelect} />
        <Component635 id={id + '-635'} depth={depth + 1} onSelect={onSelect} />
        <Component636 id={id + '-636'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
