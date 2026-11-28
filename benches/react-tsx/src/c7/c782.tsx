import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2347 } from '../c23/c2347';
import { Component2348 } from '../c23/c2348';
import { Component2349 } from '../c23/c2349';

interface Item782<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode782 { Compact, Expanded, Hidden }

export interface Component782Props extends BaseProps {
  label?: string;
  initialMode?: Mode782;
  children?: ReactNode;
}

function computeItems782(seed: number, size: number): Item782[] {
  const items: Item782[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 340) % 997 });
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

export function Component782({ id, depth, className, onSelect, label = 'Component 782', initialMode = Mode782.Compact }: Component782Props) {
  const [mode, setMode] = useState<Mode782>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems782(340, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode782.Compact ? Mode782.Expanded : Mode782.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode782.Hidden) return null;

  return (
    <section className={classNames('component-782', className, mode === Mode782.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode782.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2347 id={id + '-2347'} depth={depth + 1} onSelect={onSelect} />
        <Component2348 id={id + '-2348'} depth={depth + 1} onSelect={onSelect} />
        <Component2349 id={id + '-2349'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
