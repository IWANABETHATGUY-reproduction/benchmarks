import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2374 } from '../c23/c2374';
import { Component2375 } from '../c23/c2375';
import { Component2376 } from '../c23/c2376';

interface Item791<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode791 { Compact, Expanded, Hidden }

export interface Component791Props extends BaseProps {
  label?: string;
  initialMode?: Mode791;
  children?: ReactNode;
}

function computeItems791(seed: number, size: number): Item791[] {
  const items: Item791[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 990) % 997 });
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

export function Component791({ id, depth, className, onSelect, label = 'Component 791', initialMode = Mode791.Compact }: Component791Props) {
  const [mode, setMode] = useState<Mode791>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems791(990, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode791.Compact ? Mode791.Expanded : Mode791.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode791.Hidden) return null;

  return (
    <section className={classNames('component-791', className, mode === Mode791.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode791.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2374 id={id + '-2374'} depth={depth + 1} onSelect={onSelect} />
        <Component2375 id={id + '-2375'} depth={depth + 1} onSelect={onSelect} />
        <Component2376 id={id + '-2376'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
