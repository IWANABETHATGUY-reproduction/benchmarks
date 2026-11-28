import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3925 } from '../c39/c3925';
import { Component3926 } from '../c39/c3926';
import { Component3927 } from '../c39/c3927';

interface Item1308<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1308 { Compact, Expanded, Hidden }

export interface Component1308Props extends BaseProps {
  label?: string;
  initialMode?: Mode1308;
  children?: ReactNode;
}

function computeItems1308(seed: number, size: number): Item1308[] {
  const items: Item1308[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 666) % 997 });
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

export function Component1308({ id, depth, className, onSelect, label = 'Component 1308', initialMode = Mode1308.Compact }: Component1308Props) {
  const [mode, setMode] = useState<Mode1308>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1308(666, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1308.Compact ? Mode1308.Expanded : Mode1308.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1308.Hidden) return null;

  return (
    <section className={classNames('component-1308', className, mode === Mode1308.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1308.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3925 id={id + '-3925'} depth={depth + 1} onSelect={onSelect} />
        <Component3926 id={id + '-3926'} depth={depth + 1} onSelect={onSelect} />
        <Component3927 id={id + '-3927'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
