import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3763 } from '../c37/c3763';
import { Component3764 } from '../c37/c3764';
import { Component3765 } from '../c37/c3765';

interface Item1254<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1254 { Compact, Expanded, Hidden }

export interface Component1254Props extends BaseProps {
  label?: string;
  initialMode?: Mode1254;
  children?: ReactNode;
}

function computeItems1254(seed: number, size: number): Item1254[] {
  const items: Item1254[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 6) % 997 });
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

export function Component1254({ id, depth, className, onSelect, label = 'Component 1254', initialMode = Mode1254.Compact }: Component1254Props) {
  const [mode, setMode] = useState<Mode1254>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1254(6, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1254.Compact ? Mode1254.Expanded : Mode1254.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1254.Hidden) return null;

  return (
    <section className={classNames('component-1254', className, mode === Mode1254.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1254.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3763 id={id + '-3763'} depth={depth + 1} onSelect={onSelect} />
        <Component3764 id={id + '-3764'} depth={depth + 1} onSelect={onSelect} />
        <Component3765 id={id + '-3765'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
