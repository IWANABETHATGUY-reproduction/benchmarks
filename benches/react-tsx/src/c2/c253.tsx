import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component760 } from '../c7/c760';
import { Component761 } from '../c7/c761';
import { Component762 } from '../c7/c762';

interface Item253<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode253 { Compact, Expanded, Hidden }

export interface Component253Props extends BaseProps {
  label?: string;
  initialMode?: Mode253;
  children?: ReactNode;
}

function computeItems253(seed: number, size: number): Item253[] {
  const items: Item253[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 780) % 997 });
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

export function Component253({ id, depth, className, onSelect, label = 'Component 253', initialMode = Mode253.Compact }: Component253Props) {
  const [mode, setMode] = useState<Mode253>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems253(780, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode253.Compact ? Mode253.Expanded : Mode253.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode253.Hidden) return null;

  return (
    <section className={classNames('component-253', className, mode === Mode253.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode253.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component760 id={id + '-760'} depth={depth + 1} onSelect={onSelect} />
        <Component761 id={id + '-761'} depth={depth + 1} onSelect={onSelect} />
        <Component762 id={id + '-762'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
