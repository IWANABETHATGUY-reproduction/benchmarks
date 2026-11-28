import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3916 } from '../c39/c3916';
import { Component3917 } from '../c39/c3917';
import { Component3918 } from '../c39/c3918';

interface Item1305<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1305 { Compact, Expanded, Hidden }

export interface Component1305Props extends BaseProps {
  label?: string;
  initialMode?: Mode1305;
  children?: ReactNode;
}

function computeItems1305(seed: number, size: number): Item1305[] {
  const items: Item1305[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 321) % 997 });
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

export function Component1305({ id, depth, className, onSelect, label = 'Component 1305', initialMode = Mode1305.Compact }: Component1305Props) {
  const [mode, setMode] = useState<Mode1305>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1305(321, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1305.Compact ? Mode1305.Expanded : Mode1305.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1305.Hidden) return null;

  return (
    <section className={classNames('component-1305', className, mode === Mode1305.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1305.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3916 id={id + '-3916'} depth={depth + 1} onSelect={onSelect} />
        <Component3917 id={id + '-3917'} depth={depth + 1} onSelect={onSelect} />
        <Component3918 id={id + '-3918'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
