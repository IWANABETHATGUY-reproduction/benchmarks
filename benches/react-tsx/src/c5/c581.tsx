import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1744 } from '../c17/c1744';
import { Component1745 } from '../c17/c1745';
import { Component1746 } from '../c17/c1746';

interface Item581<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode581 { Compact, Expanded, Hidden }

export interface Component581Props extends BaseProps {
  label?: string;
  initialMode?: Mode581;
  children?: ReactNode;
}

function computeItems581(seed: number, size: number): Item581[] {
  const items: Item581[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 591) % 997 });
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

export function Component581({ id, depth, className, onSelect, label = 'Component 581', initialMode = Mode581.Compact }: Component581Props) {
  const [mode, setMode] = useState<Mode581>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems581(591, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode581.Compact ? Mode581.Expanded : Mode581.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode581.Hidden) return null;

  return (
    <section className={classNames('component-581', className, mode === Mode581.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode581.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1744 id={id + '-1744'} depth={depth + 1} onSelect={onSelect} />
        <Component1745 id={id + '-1745'} depth={depth + 1} onSelect={onSelect} />
        <Component1746 id={id + '-1746'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
