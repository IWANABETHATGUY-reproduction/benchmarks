import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component649 } from '../c6/c649';
import { Component650 } from '../c6/c650';
import { Component651 } from '../c6/c651';

interface Item216<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode216 { Compact, Expanded, Hidden }

export interface Component216Props extends BaseProps {
  label?: string;
  initialMode?: Mode216;
  children?: ReactNode;
}

function computeItems216(seed: number, size: number): Item216[] {
  const items: Item216[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 155) % 997 });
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

export function Component216({ id, depth, className, onSelect, label = 'Component 216', initialMode = Mode216.Compact }: Component216Props) {
  const [mode, setMode] = useState<Mode216>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems216(155, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode216.Compact ? Mode216.Expanded : Mode216.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode216.Hidden) return null;

  return (
    <section className={classNames('component-216', className, mode === Mode216.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode216.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component649 id={id + '-649'} depth={depth + 1} onSelect={onSelect} />
        <Component650 id={id + '-650'} depth={depth + 1} onSelect={onSelect} />
        <Component651 id={id + '-651'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
