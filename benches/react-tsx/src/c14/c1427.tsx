import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4282 } from '../c42/c4282';
import { Component4283 } from '../c42/c4283';
import { Component4284 } from '../c42/c4284';

interface Item1427<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1427 { Compact, Expanded, Hidden }

export interface Component1427Props extends BaseProps {
  label?: string;
  initialMode?: Mode1427;
  children?: ReactNode;
}

function computeItems1427(seed: number, size: number): Item1427[] {
  const items: Item1427[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 240) % 997 });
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

export function Component1427({ id, depth, className, onSelect, label = 'Component 1427', initialMode = Mode1427.Compact }: Component1427Props) {
  const [mode, setMode] = useState<Mode1427>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1427(240, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1427.Compact ? Mode1427.Expanded : Mode1427.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1427.Hidden) return null;

  return (
    <section className={classNames('component-1427', className, mode === Mode1427.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1427.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4282 id={id + '-4282'} depth={depth + 1} onSelect={onSelect} />
        <Component4283 id={id + '-4283'} depth={depth + 1} onSelect={onSelect} />
        <Component4284 id={id + '-4284'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
