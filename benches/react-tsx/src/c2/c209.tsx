import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component628 } from '../c6/c628';
import { Component629 } from '../c6/c629';
import { Component630 } from '../c6/c630';

interface Item209<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode209 { Compact, Expanded, Hidden }

export interface Component209Props extends BaseProps {
  label?: string;
  initialMode?: Mode209;
  children?: ReactNode;
}

function computeItems209(seed: number, size: number): Item209[] {
  const items: Item209[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 965) % 997 });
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

export function Component209({ id, depth, className, onSelect, label = 'Component 209', initialMode = Mode209.Compact }: Component209Props) {
  const [mode, setMode] = useState<Mode209>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems209(965, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode209.Compact ? Mode209.Expanded : Mode209.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode209.Hidden) return null;

  return (
    <section className={classNames('component-209', className, mode === Mode209.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode209.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component628 id={id + '-628'} depth={depth + 1} onSelect={onSelect} />
        <Component629 id={id + '-629'} depth={depth + 1} onSelect={onSelect} />
        <Component630 id={id + '-630'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
