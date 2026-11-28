import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4246 } from '../c42/c4246';
import { Component4247 } from '../c42/c4247';
import { Component4248 } from '../c42/c4248';

interface Item1415<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1415 { Compact, Expanded, Hidden }

export interface Component1415Props extends BaseProps {
  label?: string;
  initialMode?: Mode1415;
  children?: ReactNode;
}

function computeItems1415(seed: number, size: number): Item1415[] {
  const items: Item1415[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 25) % 997 });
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

export function Component1415({ id, depth, className, onSelect, label = 'Component 1415', initialMode = Mode1415.Compact }: Component1415Props) {
  const [mode, setMode] = useState<Mode1415>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1415(25, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1415.Compact ? Mode1415.Expanded : Mode1415.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1415.Hidden) return null;

  return (
    <section className={classNames('component-1415', className, mode === Mode1415.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1415.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4246 id={id + '-4246'} depth={depth + 1} onSelect={onSelect} />
        <Component4247 id={id + '-4247'} depth={depth + 1} onSelect={onSelect} />
        <Component4248 id={id + '-4248'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
