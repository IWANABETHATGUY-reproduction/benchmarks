import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3142 } from '../c31/c3142';
import { Component3143 } from '../c31/c3143';
import { Component3144 } from '../c31/c3144';

interface Item1047<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1047 { Compact, Expanded, Hidden }

export interface Component1047Props extends BaseProps {
  label?: string;
  initialMode?: Mode1047;
  children?: ReactNode;
}

function computeItems1047(seed: number, size: number): Item1047[] {
  const items: Item1047[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 21) % 997 });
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

export function Component1047({ id, depth, className, onSelect, label = 'Component 1047', initialMode = Mode1047.Compact }: Component1047Props) {
  const [mode, setMode] = useState<Mode1047>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1047(21, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1047.Compact ? Mode1047.Expanded : Mode1047.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1047.Hidden) return null;

  return (
    <section className={classNames('component-1047', className, mode === Mode1047.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1047.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3142 id={id + '-3142'} depth={depth + 1} onSelect={onSelect} />
        <Component3143 id={id + '-3143'} depth={depth + 1} onSelect={onSelect} />
        <Component3144 id={id + '-3144'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
