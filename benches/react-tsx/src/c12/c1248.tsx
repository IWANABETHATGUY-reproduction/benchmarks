import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3745 } from '../c37/c3745';
import { Component3746 } from '../c37/c3746';
import { Component3747 } from '../c37/c3747';

interface Item1248<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1248 { Compact, Expanded, Hidden }

export interface Component1248Props extends BaseProps {
  label?: string;
  initialMode?: Mode1248;
  children?: ReactNode;
}

function computeItems1248(seed: number, size: number): Item1248[] {
  const items: Item1248[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 244) % 997 });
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

export function Component1248({ id, depth, className, onSelect, label = 'Component 1248', initialMode = Mode1248.Compact }: Component1248Props) {
  const [mode, setMode] = useState<Mode1248>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1248(244, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1248.Compact ? Mode1248.Expanded : Mode1248.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1248.Hidden) return null;

  return (
    <section className={classNames('component-1248', className, mode === Mode1248.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1248.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3745 id={id + '-3745'} depth={depth + 1} onSelect={onSelect} />
        <Component3746 id={id + '-3746'} depth={depth + 1} onSelect={onSelect} />
        <Component3747 id={id + '-3747'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
