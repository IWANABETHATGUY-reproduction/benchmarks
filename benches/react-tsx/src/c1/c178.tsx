import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component535 } from '../c5/c535';
import { Component536 } from '../c5/c536';
import { Component537 } from '../c5/c537';

interface Item178<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode178 { Compact, Expanded, Hidden }

export interface Component178Props extends BaseProps {
  label?: string;
  initialMode?: Mode178;
  children?: ReactNode;
}

function computeItems178(seed: number, size: number): Item178[] {
  const items: Item178[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 70) % 997 });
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

export function Component178({ id, depth, className, onSelect, label = 'Component 178', initialMode = Mode178.Compact }: Component178Props) {
  const [mode, setMode] = useState<Mode178>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems178(70, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode178.Compact ? Mode178.Expanded : Mode178.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode178.Hidden) return null;

  return (
    <section className={classNames('component-178', className, mode === Mode178.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode178.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component535 id={id + '-535'} depth={depth + 1} onSelect={onSelect} />
        <Component536 id={id + '-536'} depth={depth + 1} onSelect={onSelect} />
        <Component537 id={id + '-537'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
