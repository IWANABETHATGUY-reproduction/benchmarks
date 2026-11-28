import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1609 } from '../c16/c1609';
import { Component1610 } from '../c16/c1610';
import { Component1611 } from '../c16/c1611';

interface Item536<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode536 { Compact, Expanded, Hidden }

export interface Component536Props extends BaseProps {
  label?: string;
  initialMode?: Mode536;
  children?: ReactNode;
}

function computeItems536(seed: number, size: number): Item536[] {
  const items: Item536[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 53) % 997 });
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

export function Component536({ id, depth, className, onSelect, label = 'Component 536', initialMode = Mode536.Compact }: Component536Props) {
  const [mode, setMode] = useState<Mode536>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems536(53, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode536.Compact ? Mode536.Expanded : Mode536.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode536.Hidden) return null;

  return (
    <section className={classNames('component-536', className, mode === Mode536.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode536.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1609 id={id + '-1609'} depth={depth + 1} onSelect={onSelect} />
        <Component1610 id={id + '-1610'} depth={depth + 1} onSelect={onSelect} />
        <Component1611 id={id + '-1611'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
