import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component937 } from '../c9/c937';
import { Component938 } from '../c9/c938';
import { Component939 } from '../c9/c939';

interface Item312<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode312 { Compact, Expanded, Hidden }

export interface Component312Props extends BaseProps {
  label?: string;
  initialMode?: Mode312;
  children?: ReactNode;
}

function computeItems312(seed: number, size: number): Item312[] {
  const items: Item312[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 627) % 997 });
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

export function Component312({ id, depth, className, onSelect, label = 'Component 312', initialMode = Mode312.Compact }: Component312Props) {
  const [mode, setMode] = useState<Mode312>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems312(627, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode312.Compact ? Mode312.Expanded : Mode312.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode312.Hidden) return null;

  return (
    <section className={classNames('component-312', className, mode === Mode312.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode312.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component937 id={id + '-937'} depth={depth + 1} onSelect={onSelect} />
        <Component938 id={id + '-938'} depth={depth + 1} onSelect={onSelect} />
        <Component939 id={id + '-939'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
