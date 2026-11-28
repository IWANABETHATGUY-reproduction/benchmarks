import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4669 } from '../c46/c4669';
import { Component4670 } from '../c46/c4670';
import { Component4671 } from '../c46/c4671';

interface Item1556<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1556 { Compact, Expanded, Hidden }

export interface Component1556Props extends BaseProps {
  label?: string;
  initialMode?: Mode1556;
  children?: ReactNode;
}

function computeItems1556(seed: number, size: number): Item1556[] {
  const items: Item1556[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 236) % 997 });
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

export function Component1556({ id, depth, className, onSelect, label = 'Component 1556', initialMode = Mode1556.Compact }: Component1556Props) {
  const [mode, setMode] = useState<Mode1556>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1556(236, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1556.Compact ? Mode1556.Expanded : Mode1556.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1556.Hidden) return null;

  return (
    <section className={classNames('component-1556', className, mode === Mode1556.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1556.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4669 id={id + '-4669'} depth={depth + 1} onSelect={onSelect} />
        <Component4670 id={id + '-4670'} depth={depth + 1} onSelect={onSelect} />
        <Component4671 id={id + '-4671'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
