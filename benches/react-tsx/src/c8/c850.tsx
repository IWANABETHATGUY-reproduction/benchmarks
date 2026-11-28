import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2551 } from '../c25/c2551';
import { Component2552 } from '../c25/c2552';
import { Component2553 } from '../c25/c2553';

interface Item850<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode850 { Compact, Expanded, Hidden }

export interface Component850Props extends BaseProps {
  label?: string;
  initialMode?: Mode850;
  children?: ReactNode;
}

function computeItems850(seed: number, size: number): Item850[] {
  const items: Item850[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 849) % 997 });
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

export function Component850({ id, depth, className, onSelect, label = 'Component 850', initialMode = Mode850.Compact }: Component850Props) {
  const [mode, setMode] = useState<Mode850>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems850(849, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode850.Compact ? Mode850.Expanded : Mode850.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode850.Hidden) return null;

  return (
    <section className={classNames('component-850', className, mode === Mode850.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode850.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2551 id={id + '-2551'} depth={depth + 1} onSelect={onSelect} />
        <Component2552 id={id + '-2552'} depth={depth + 1} onSelect={onSelect} />
        <Component2553 id={id + '-2553'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
