import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component28 } from './c28';
import { Component29 } from './c29';
import { Component30 } from './c30';

interface Item9<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode9 { Compact, Expanded, Hidden }

export interface Component9Props extends BaseProps {
  label?: string;
  initialMode?: Mode9;
  children?: ReactNode;
}

function computeItems9(seed: number, size: number): Item9[] {
  const items: Item9[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 994) % 997 });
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

export function Component9({ id, depth, className, onSelect, label = 'Component 9', initialMode = Mode9.Compact }: Component9Props) {
  const [mode, setMode] = useState<Mode9>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems9(994, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode9.Compact ? Mode9.Expanded : Mode9.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode9.Hidden) return null;

  return (
    <section className={classNames('component-9', className, mode === Mode9.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode9.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component28 id={id + '-28'} depth={depth + 1} onSelect={onSelect} />
        <Component29 id={id + '-29'} depth={depth + 1} onSelect={onSelect} />
        <Component30 id={id + '-30'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
