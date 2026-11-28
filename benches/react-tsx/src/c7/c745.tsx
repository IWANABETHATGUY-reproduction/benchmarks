import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2236 } from '../c22/c2236';
import { Component2237 } from '../c22/c2237';
import { Component2238 } from '../c22/c2238';

interface Item745<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode745 { Compact, Expanded, Hidden }

export interface Component745Props extends BaseProps {
  label?: string;
  initialMode?: Mode745;
  children?: ReactNode;
}

function computeItems745(seed: number, size: number): Item745[] {
  const items: Item745[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 506) % 997 });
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

export function Component745({ id, depth, className, onSelect, label = 'Component 745', initialMode = Mode745.Compact }: Component745Props) {
  const [mode, setMode] = useState<Mode745>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems745(506, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode745.Compact ? Mode745.Expanded : Mode745.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode745.Hidden) return null;

  return (
    <section className={classNames('component-745', className, mode === Mode745.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode745.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2236 id={id + '-2236'} depth={depth + 1} onSelect={onSelect} />
        <Component2237 id={id + '-2237'} depth={depth + 1} onSelect={onSelect} />
        <Component2238 id={id + '-2238'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
