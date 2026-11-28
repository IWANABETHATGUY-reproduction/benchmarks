import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2191 } from '../c21/c2191';
import { Component2192 } from '../c21/c2192';
import { Component2193 } from '../c21/c2193';

interface Item730<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode730 { Compact, Expanded, Hidden }

export interface Component730Props extends BaseProps {
  label?: string;
  initialMode?: Mode730;
  children?: ReactNode;
}

function computeItems730(seed: number, size: number): Item730[] {
  const items: Item730[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 995) % 997 });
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

export function Component730({ id, depth, className, onSelect, label = 'Component 730', initialMode = Mode730.Compact }: Component730Props) {
  const [mode, setMode] = useState<Mode730>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems730(995, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode730.Compact ? Mode730.Expanded : Mode730.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode730.Hidden) return null;

  return (
    <section className={classNames('component-730', className, mode === Mode730.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode730.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2191 id={id + '-2191'} depth={depth + 1} onSelect={onSelect} />
        <Component2192 id={id + '-2192'} depth={depth + 1} onSelect={onSelect} />
        <Component2193 id={id + '-2193'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
