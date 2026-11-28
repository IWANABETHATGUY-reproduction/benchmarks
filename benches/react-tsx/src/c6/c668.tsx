import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2005 } from '../c20/c2005';
import { Component2006 } from '../c20/c2006';
import { Component2007 } from '../c20/c2007';

interface Item668<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode668 { Compact, Expanded, Hidden }

export interface Component668Props extends BaseProps {
  label?: string;
  initialMode?: Mode668;
  children?: ReactNode;
}

function computeItems668(seed: number, size: number): Item668[] {
  const items: Item668[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 32) % 997 });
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

export function Component668({ id, depth, className, onSelect, label = 'Component 668', initialMode = Mode668.Compact }: Component668Props) {
  const [mode, setMode] = useState<Mode668>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems668(32, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode668.Compact ? Mode668.Expanded : Mode668.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode668.Hidden) return null;

  return (
    <section className={classNames('component-668', className, mode === Mode668.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode668.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2005 id={id + '-2005'} depth={depth + 1} onSelect={onSelect} />
        <Component2006 id={id + '-2006'} depth={depth + 1} onSelect={onSelect} />
        <Component2007 id={id + '-2007'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
