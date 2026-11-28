import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component829 } from '../c8/c829';
import { Component830 } from '../c8/c830';
import { Component831 } from '../c8/c831';

interface Item276<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode276 { Compact, Expanded, Hidden }

export interface Component276Props extends BaseProps {
  label?: string;
  initialMode?: Mode276;
  children?: ReactNode;
}

function computeItems276(seed: number, size: number): Item276[] {
  const items: Item276[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 954) % 997 });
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

export function Component276({ id, depth, className, onSelect, label = 'Component 276', initialMode = Mode276.Compact }: Component276Props) {
  const [mode, setMode] = useState<Mode276>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems276(954, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode276.Compact ? Mode276.Expanded : Mode276.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode276.Hidden) return null;

  return (
    <section className={classNames('component-276', className, mode === Mode276.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode276.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component829 id={id + '-829'} depth={depth + 1} onSelect={onSelect} />
        <Component830 id={id + '-830'} depth={depth + 1} onSelect={onSelect} />
        <Component831 id={id + '-831'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
