import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4270 } from '../c42/c4270';
import { Component4271 } from '../c42/c4271';
import { Component4272 } from '../c42/c4272';

interface Item1423<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1423 { Compact, Expanded, Hidden }

export interface Component1423Props extends BaseProps {
  label?: string;
  initialMode?: Mode1423;
  children?: ReactNode;
}

function computeItems1423(seed: number, size: number): Item1423[] {
  const items: Item1423[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 979) % 997 });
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

export function Component1423({ id, depth, className, onSelect, label = 'Component 1423', initialMode = Mode1423.Compact }: Component1423Props) {
  const [mode, setMode] = useState<Mode1423>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1423(979, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1423.Compact ? Mode1423.Expanded : Mode1423.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1423.Hidden) return null;

  return (
    <section className={classNames('component-1423', className, mode === Mode1423.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1423.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4270 id={id + '-4270'} depth={depth + 1} onSelect={onSelect} />
        <Component4271 id={id + '-4271'} depth={depth + 1} onSelect={onSelect} />
        <Component4272 id={id + '-4272'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
