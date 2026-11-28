import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2248 } from '../c22/c2248';
import { Component2249 } from '../c22/c2249';
import { Component2250 } from '../c22/c2250';

interface Item749<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode749 { Compact, Expanded, Hidden }

export interface Component749Props extends BaseProps {
  label?: string;
  initialMode?: Mode749;
  children?: ReactNode;
}

function computeItems749(seed: number, size: number): Item749[] {
  const items: Item749[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 404) % 997 });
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

export function Component749({ id, depth, className, onSelect, label = 'Component 749', initialMode = Mode749.Compact }: Component749Props) {
  const [mode, setMode] = useState<Mode749>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems749(404, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode749.Compact ? Mode749.Expanded : Mode749.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode749.Hidden) return null;

  return (
    <section className={classNames('component-749', className, mode === Mode749.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode749.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2248 id={id + '-2248'} depth={depth + 1} onSelect={onSelect} />
        <Component2249 id={id + '-2249'} depth={depth + 1} onSelect={onSelect} />
        <Component2250 id={id + '-2250'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
