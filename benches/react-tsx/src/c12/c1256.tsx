import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3769 } from '../c37/c3769';
import { Component3770 } from '../c37/c3770';
import { Component3771 } from '../c37/c3771';

interface Item1256<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1256 { Compact, Expanded, Hidden }

export interface Component1256Props extends BaseProps {
  label?: string;
  initialMode?: Mode1256;
  children?: ReactNode;
}

function computeItems1256(seed: number, size: number): Item1256[] {
  const items: Item1256[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 944) % 997 });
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

export function Component1256({ id, depth, className, onSelect, label = 'Component 1256', initialMode = Mode1256.Compact }: Component1256Props) {
  const [mode, setMode] = useState<Mode1256>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1256(944, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1256.Compact ? Mode1256.Expanded : Mode1256.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1256.Hidden) return null;

  return (
    <section className={classNames('component-1256', className, mode === Mode1256.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1256.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3769 id={id + '-3769'} depth={depth + 1} onSelect={onSelect} />
        <Component3770 id={id + '-3770'} depth={depth + 1} onSelect={onSelect} />
        <Component3771 id={id + '-3771'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
