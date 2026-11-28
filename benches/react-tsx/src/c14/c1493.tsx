import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4480 } from '../c44/c4480';
import { Component4481 } from '../c44/c4481';
import { Component4482 } from '../c44/c4482';

interface Item1493<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1493 { Compact, Expanded, Hidden }

export interface Component1493Props extends BaseProps {
  label?: string;
  initialMode?: Mode1493;
  children?: ReactNode;
}

function computeItems1493(seed: number, size: number): Item1493[] {
  const items: Item1493[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 588) % 997 });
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

export function Component1493({ id, depth, className, onSelect, label = 'Component 1493', initialMode = Mode1493.Compact }: Component1493Props) {
  const [mode, setMode] = useState<Mode1493>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1493(588, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1493.Compact ? Mode1493.Expanded : Mode1493.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1493.Hidden) return null;

  return (
    <section className={classNames('component-1493', className, mode === Mode1493.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1493.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4480 id={id + '-4480'} depth={depth + 1} onSelect={onSelect} />
        <Component4481 id={id + '-4481'} depth={depth + 1} onSelect={onSelect} />
        <Component4482 id={id + '-4482'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
