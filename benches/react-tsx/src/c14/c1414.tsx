import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4243 } from '../c42/c4243';
import { Component4244 } from '../c42/c4244';
import { Component4245 } from '../c42/c4245';

interface Item1414<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1414 { Compact, Expanded, Hidden }

export interface Component1414Props extends BaseProps {
  label?: string;
  initialMode?: Mode1414;
  children?: ReactNode;
}

function computeItems1414(seed: number, size: number): Item1414[] {
  const items: Item1414[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 756) % 997 });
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

export function Component1414({ id, depth, className, onSelect, label = 'Component 1414', initialMode = Mode1414.Compact }: Component1414Props) {
  const [mode, setMode] = useState<Mode1414>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1414(756, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1414.Compact ? Mode1414.Expanded : Mode1414.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1414.Hidden) return null;

  return (
    <section className={classNames('component-1414', className, mode === Mode1414.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1414.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4243 id={id + '-4243'} depth={depth + 1} onSelect={onSelect} />
        <Component4244 id={id + '-4244'} depth={depth + 1} onSelect={onSelect} />
        <Component4245 id={id + '-4245'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
