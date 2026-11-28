import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4357 } from '../c43/c4357';
import { Component4358 } from '../c43/c4358';
import { Component4359 } from '../c43/c4359';

interface Item1452<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1452 { Compact, Expanded, Hidden }

export interface Component1452Props extends BaseProps {
  label?: string;
  initialMode?: Mode1452;
  children?: ReactNode;
}

function computeItems1452(seed: number, size: number): Item1452[] {
  const items: Item1452[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 112) % 997 });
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

export function Component1452({ id, depth, className, onSelect, label = 'Component 1452', initialMode = Mode1452.Compact }: Component1452Props) {
  const [mode, setMode] = useState<Mode1452>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1452(112, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1452.Compact ? Mode1452.Expanded : Mode1452.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1452.Hidden) return null;

  return (
    <section className={classNames('component-1452', className, mode === Mode1452.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1452.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4357 id={id + '-4357'} depth={depth + 1} onSelect={onSelect} />
        <Component4358 id={id + '-4358'} depth={depth + 1} onSelect={onSelect} />
        <Component4359 id={id + '-4359'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
