import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3289 } from '../c32/c3289';
import { Component3290 } from '../c32/c3290';
import { Component3291 } from '../c32/c3291';

interface Item1096<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1096 { Compact, Expanded, Hidden }

export interface Component1096Props extends BaseProps {
  label?: string;
  initialMode?: Mode1096;
  children?: ReactNode;
}

function computeItems1096(seed: number, size: number): Item1096[] {
  const items: Item1096[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 611) % 997 });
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

export function Component1096({ id, depth, className, onSelect, label = 'Component 1096', initialMode = Mode1096.Compact }: Component1096Props) {
  const [mode, setMode] = useState<Mode1096>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1096(611, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1096.Compact ? Mode1096.Expanded : Mode1096.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1096.Hidden) return null;

  return (
    <section className={classNames('component-1096', className, mode === Mode1096.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1096.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3289 id={id + '-3289'} depth={depth + 1} onSelect={onSelect} />
        <Component3290 id={id + '-3290'} depth={depth + 1} onSelect={onSelect} />
        <Component3291 id={id + '-3291'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
