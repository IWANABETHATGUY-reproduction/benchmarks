import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component802 } from '../c8/c802';
import { Component803 } from '../c8/c803';
import { Component804 } from '../c8/c804';

interface Item267<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode267 { Compact, Expanded, Hidden }

export interface Component267Props extends BaseProps {
  label?: string;
  initialMode?: Mode267;
  children?: ReactNode;
}

function computeItems267(seed: number, size: number): Item267[] {
  const items: Item267[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 205) % 997 });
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

export function Component267({ id, depth, className, onSelect, label = 'Component 267', initialMode = Mode267.Compact }: Component267Props) {
  const [mode, setMode] = useState<Mode267>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems267(205, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode267.Compact ? Mode267.Expanded : Mode267.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode267.Hidden) return null;

  return (
    <section className={classNames('component-267', className, mode === Mode267.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode267.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component802 id={id + '-802'} depth={depth + 1} onSelect={onSelect} />
        <Component803 id={id + '-803'} depth={depth + 1} onSelect={onSelect} />
        <Component804 id={id + '-804'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
