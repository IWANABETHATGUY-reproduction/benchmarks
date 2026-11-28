import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2224 } from '../c22/c2224';
import { Component2225 } from '../c22/c2225';
import { Component2226 } from '../c22/c2226';

interface Item741<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode741 { Compact, Expanded, Hidden }

export interface Component741Props extends BaseProps {
  label?: string;
  initialMode?: Mode741;
  children?: ReactNode;
}

function computeItems741(seed: number, size: number): Item741[] {
  const items: Item741[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 267) % 997 });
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

export function Component741({ id, depth, className, onSelect, label = 'Component 741', initialMode = Mode741.Compact }: Component741Props) {
  const [mode, setMode] = useState<Mode741>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems741(267, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode741.Compact ? Mode741.Expanded : Mode741.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode741.Hidden) return null;

  return (
    <section className={classNames('component-741', className, mode === Mode741.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode741.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2224 id={id + '-2224'} depth={depth + 1} onSelect={onSelect} />
        <Component2225 id={id + '-2225'} depth={depth + 1} onSelect={onSelect} />
        <Component2226 id={id + '-2226'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
