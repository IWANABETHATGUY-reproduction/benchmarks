import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1249 } from '../c12/c1249';
import { Component1250 } from '../c12/c1250';
import { Component1251 } from '../c12/c1251';

interface Item416<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode416 { Compact, Expanded, Hidden }

export interface Component416Props extends BaseProps {
  label?: string;
  initialMode?: Mode416;
  children?: ReactNode;
}

function computeItems416(seed: number, size: number): Item416[] {
  const items: Item416[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 346) % 997 });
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

export function Component416({ id, depth, className, onSelect, label = 'Component 416', initialMode = Mode416.Compact }: Component416Props) {
  const [mode, setMode] = useState<Mode416>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems416(346, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode416.Compact ? Mode416.Expanded : Mode416.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode416.Hidden) return null;

  return (
    <section className={classNames('component-416', className, mode === Mode416.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode416.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1249 id={id + '-1249'} depth={depth + 1} onSelect={onSelect} />
        <Component1250 id={id + '-1250'} depth={depth + 1} onSelect={onSelect} />
        <Component1251 id={id + '-1251'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
