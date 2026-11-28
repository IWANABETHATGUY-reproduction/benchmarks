import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component862 } from '../c8/c862';
import { Component863 } from '../c8/c863';
import { Component864 } from '../c8/c864';

interface Item287<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode287 { Compact, Expanded, Hidden }

export interface Component287Props extends BaseProps {
  label?: string;
  initialMode?: Mode287;
  children?: ReactNode;
}

function computeItems287(seed: number, size: number): Item287[] {
  const items: Item287[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 785) % 997 });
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

export function Component287({ id, depth, className, onSelect, label = 'Component 287', initialMode = Mode287.Compact }: Component287Props) {
  const [mode, setMode] = useState<Mode287>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems287(785, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode287.Compact ? Mode287.Expanded : Mode287.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode287.Hidden) return null;

  return (
    <section className={classNames('component-287', className, mode === Mode287.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode287.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component862 id={id + '-862'} depth={depth + 1} onSelect={onSelect} />
        <Component863 id={id + '-863'} depth={depth + 1} onSelect={onSelect} />
        <Component864 id={id + '-864'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
