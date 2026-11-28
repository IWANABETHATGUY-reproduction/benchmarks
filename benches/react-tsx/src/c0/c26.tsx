import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component79 } from './c79';
import { Component80 } from './c80';
import { Component81 } from './c81';

interface Item26<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode26 { Compact, Expanded, Hidden }

export interface Component26Props extends BaseProps {
  label?: string;
  initialMode?: Mode26;
  children?: ReactNode;
}

function computeItems26(seed: number, size: number): Item26[] {
  const items: Item26[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 294) % 997 });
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

export function Component26({ id, depth, className, onSelect, label = 'Component 26', initialMode = Mode26.Compact }: Component26Props) {
  const [mode, setMode] = useState<Mode26>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems26(294, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode26.Compact ? Mode26.Expanded : Mode26.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode26.Hidden) return null;

  return (
    <section className={classNames('component-26', className, mode === Mode26.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode26.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component79 id={id + '-79'} depth={depth + 1} onSelect={onSelect} />
        <Component80 id={id + '-80'} depth={depth + 1} onSelect={onSelect} />
        <Component81 id={id + '-81'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
