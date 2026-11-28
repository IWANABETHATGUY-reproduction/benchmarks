import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3535 } from '../c35/c3535';
import { Component3536 } from '../c35/c3536';
import { Component3537 } from '../c35/c3537';

interface Item1178<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1178 { Compact, Expanded, Hidden }

export interface Component1178Props extends BaseProps {
  label?: string;
  initialMode?: Mode1178;
  children?: ReactNode;
}

function computeItems1178(seed: number, size: number): Item1178[] {
  const items: Item1178[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 600) % 997 });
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

export function Component1178({ id, depth, className, onSelect, label = 'Component 1178', initialMode = Mode1178.Compact }: Component1178Props) {
  const [mode, setMode] = useState<Mode1178>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1178(600, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1178.Compact ? Mode1178.Expanded : Mode1178.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1178.Hidden) return null;

  return (
    <section className={classNames('component-1178', className, mode === Mode1178.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1178.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3535 id={id + '-3535'} depth={depth + 1} onSelect={onSelect} />
        <Component3536 id={id + '-3536'} depth={depth + 1} onSelect={onSelect} />
        <Component3537 id={id + '-3537'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
