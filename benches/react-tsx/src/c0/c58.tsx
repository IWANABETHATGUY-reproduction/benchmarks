import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component175 } from '../c1/c175';
import { Component176 } from '../c1/c176';
import { Component177 } from '../c1/c177';

interface Item58<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode58 { Compact, Expanded, Hidden }

export interface Component58Props extends BaseProps {
  label?: string;
  initialMode?: Mode58;
  children?: ReactNode;
}

function computeItems58(seed: number, size: number): Item58[] {
  const items: Item58[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 692) % 997 });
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

export function Component58({ id, depth, className, onSelect, label = 'Component 58', initialMode = Mode58.Compact }: Component58Props) {
  const [mode, setMode] = useState<Mode58>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems58(692, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode58.Compact ? Mode58.Expanded : Mode58.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode58.Hidden) return null;

  return (
    <section className={classNames('component-58', className, mode === Mode58.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode58.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component175 id={id + '-175'} depth={depth + 1} onSelect={onSelect} />
        <Component176 id={id + '-176'} depth={depth + 1} onSelect={onSelect} />
        <Component177 id={id + '-177'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
