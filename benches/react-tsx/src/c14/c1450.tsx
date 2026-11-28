import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4351 } from '../c43/c4351';
import { Component4352 } from '../c43/c4352';
import { Component4353 } from '../c43/c4353';

interface Item1450<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1450 { Compact, Expanded, Hidden }

export interface Component1450Props extends BaseProps {
  label?: string;
  initialMode?: Mode1450;
  children?: ReactNode;
}

function computeItems1450(seed: number, size: number): Item1450[] {
  const items: Item1450[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 76) % 997 });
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

export function Component1450({ id, depth, className, onSelect, label = 'Component 1450', initialMode = Mode1450.Compact }: Component1450Props) {
  const [mode, setMode] = useState<Mode1450>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1450(76, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1450.Compact ? Mode1450.Expanded : Mode1450.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1450.Hidden) return null;

  return (
    <section className={classNames('component-1450', className, mode === Mode1450.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1450.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4351 id={id + '-4351'} depth={depth + 1} onSelect={onSelect} />
        <Component4352 id={id + '-4352'} depth={depth + 1} onSelect={onSelect} />
        <Component4353 id={id + '-4353'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
