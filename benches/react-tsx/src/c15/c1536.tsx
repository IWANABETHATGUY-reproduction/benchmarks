import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4609 } from '../c46/c4609';
import { Component4610 } from '../c46/c4610';
import { Component4611 } from '../c46/c4611';

interface Item1536<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1536 { Compact, Expanded, Hidden }

export interface Component1536Props extends BaseProps {
  label?: string;
  initialMode?: Mode1536;
  children?: ReactNode;
}

function computeItems1536(seed: number, size: number): Item1536[] {
  const items: Item1536[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 481) % 997 });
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

export function Component1536({ id, depth, className, onSelect, label = 'Component 1536', initialMode = Mode1536.Compact }: Component1536Props) {
  const [mode, setMode] = useState<Mode1536>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1536(481, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1536.Compact ? Mode1536.Expanded : Mode1536.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1536.Hidden) return null;

  return (
    <section className={classNames('component-1536', className, mode === Mode1536.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1536.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4609 id={id + '-4609'} depth={depth + 1} onSelect={onSelect} />
        <Component4610 id={id + '-4610'} depth={depth + 1} onSelect={onSelect} />
        <Component4611 id={id + '-4611'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
