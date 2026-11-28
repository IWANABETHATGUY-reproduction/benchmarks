import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3055 } from '../c30/c3055';
import { Component3056 } from '../c30/c3056';
import { Component3057 } from '../c30/c3057';

interface Item1018<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1018 { Compact, Expanded, Hidden }

export interface Component1018Props extends BaseProps {
  label?: string;
  initialMode?: Mode1018;
  children?: ReactNode;
}

function computeItems1018(seed: number, size: number): Item1018[] {
  const items: Item1018[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 534) % 997 });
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

export function Component1018({ id, depth, className, onSelect, label = 'Component 1018', initialMode = Mode1018.Compact }: Component1018Props) {
  const [mode, setMode] = useState<Mode1018>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1018(534, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1018.Compact ? Mode1018.Expanded : Mode1018.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1018.Hidden) return null;

  return (
    <section className={classNames('component-1018', className, mode === Mode1018.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1018.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3055 id={id + '-3055'} depth={depth + 1} onSelect={onSelect} />
        <Component3056 id={id + '-3056'} depth={depth + 1} onSelect={onSelect} />
        <Component3057 id={id + '-3057'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
