import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4354 } from '../c43/c4354';
import { Component4355 } from '../c43/c4355';
import { Component4356 } from '../c43/c4356';

interface Item1451<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1451 { Compact, Expanded, Hidden }

export interface Component1451Props extends BaseProps {
  label?: string;
  initialMode?: Mode1451;
  children?: ReactNode;
}

function computeItems1451(seed: number, size: number): Item1451[] {
  const items: Item1451[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 615) % 997 });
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

export function Component1451({ id, depth, className, onSelect, label = 'Component 1451', initialMode = Mode1451.Compact }: Component1451Props) {
  const [mode, setMode] = useState<Mode1451>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1451(615, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1451.Compact ? Mode1451.Expanded : Mode1451.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1451.Hidden) return null;

  return (
    <section className={classNames('component-1451', className, mode === Mode1451.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1451.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4354 id={id + '-4354'} depth={depth + 1} onSelect={onSelect} />
        <Component4355 id={id + '-4355'} depth={depth + 1} onSelect={onSelect} />
        <Component4356 id={id + '-4356'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
