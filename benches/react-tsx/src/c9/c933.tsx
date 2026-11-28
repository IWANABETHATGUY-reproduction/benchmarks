import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2800 } from '../c28/c2800';
import { Component2801 } from '../c28/c2801';
import { Component2802 } from '../c28/c2802';

interface Item933<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode933 { Compact, Expanded, Hidden }

export interface Component933Props extends BaseProps {
  label?: string;
  initialMode?: Mode933;
  children?: ReactNode;
}

function computeItems933(seed: number, size: number): Item933[] {
  const items: Item933[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 74) % 997 });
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

export function Component933({ id, depth, className, onSelect, label = 'Component 933', initialMode = Mode933.Compact }: Component933Props) {
  const [mode, setMode] = useState<Mode933>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems933(74, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode933.Compact ? Mode933.Expanded : Mode933.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode933.Hidden) return null;

  return (
    <section className={classNames('component-933', className, mode === Mode933.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode933.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2800 id={id + '-2800'} depth={depth + 1} onSelect={onSelect} />
        <Component2801 id={id + '-2801'} depth={depth + 1} onSelect={onSelect} />
        <Component2802 id={id + '-2802'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
