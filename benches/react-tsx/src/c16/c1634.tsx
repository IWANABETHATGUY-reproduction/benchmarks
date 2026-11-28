import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4903 } from '../c49/c4903';
import { Component4904 } from '../c49/c4904';
import { Component4905 } from '../c49/c4905';

interface Item1634<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1634 { Compact, Expanded, Hidden }

export interface Component1634Props extends BaseProps {
  label?: string;
  initialMode?: Mode1634;
  children?: ReactNode;
}

function computeItems1634(seed: number, size: number): Item1634[] {
  const items: Item1634[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 67) % 997 });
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

export function Component1634({ id, depth, className, onSelect, label = 'Component 1634', initialMode = Mode1634.Compact }: Component1634Props) {
  const [mode, setMode] = useState<Mode1634>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1634(67, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1634.Compact ? Mode1634.Expanded : Mode1634.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1634.Hidden) return null;

  return (
    <section className={classNames('component-1634', className, mode === Mode1634.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1634.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4903 id={id + '-4903'} depth={depth + 1} onSelect={onSelect} />
        <Component4904 id={id + '-4904'} depth={depth + 1} onSelect={onSelect} />
        <Component4905 id={id + '-4905'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
