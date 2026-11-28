import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component355 } from '../c3/c355';
import { Component356 } from '../c3/c356';
import { Component357 } from '../c3/c357';

interface Item118<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode118 { Compact, Expanded, Hidden }

export interface Component118Props extends BaseProps {
  label?: string;
  initialMode?: Mode118;
  children?: ReactNode;
}

function computeItems118(seed: number, size: number): Item118[] {
  const items: Item118[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 250) % 997 });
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

export function Component118({ id, depth, className, onSelect, label = 'Component 118', initialMode = Mode118.Compact }: Component118Props) {
  const [mode, setMode] = useState<Mode118>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems118(250, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode118.Compact ? Mode118.Expanded : Mode118.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode118.Hidden) return null;

  return (
    <section className={classNames('component-118', className, mode === Mode118.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode118.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component355 id={id + '-355'} depth={depth + 1} onSelect={onSelect} />
        <Component356 id={id + '-356'} depth={depth + 1} onSelect={onSelect} />
        <Component357 id={id + '-357'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
