import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4432 } from '../c44/c4432';
import { Component4433 } from '../c44/c4433';
import { Component4434 } from '../c44/c4434';

interface Item1477<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1477 { Compact, Expanded, Hidden }

export interface Component1477Props extends BaseProps {
  label?: string;
  initialMode?: Mode1477;
  children?: ReactNode;
}

function computeItems1477(seed: number, size: number): Item1477[] {
  const items: Item1477[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 959) % 997 });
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

export function Component1477({ id, depth, className, onSelect, label = 'Component 1477', initialMode = Mode1477.Compact }: Component1477Props) {
  const [mode, setMode] = useState<Mode1477>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1477(959, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1477.Compact ? Mode1477.Expanded : Mode1477.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1477.Hidden) return null;

  return (
    <section className={classNames('component-1477', className, mode === Mode1477.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1477.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4432 id={id + '-4432'} depth={depth + 1} onSelect={onSelect} />
        <Component4433 id={id + '-4433'} depth={depth + 1} onSelect={onSelect} />
        <Component4434 id={id + '-4434'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
