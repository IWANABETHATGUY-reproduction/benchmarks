import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4420 } from '../c44/c4420';
import { Component4421 } from '../c44/c4421';
import { Component4422 } from '../c44/c4422';

interface Item1473<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1473 { Compact, Expanded, Hidden }

export interface Component1473Props extends BaseProps {
  label?: string;
  initialMode?: Mode1473;
  children?: ReactNode;
}

function computeItems1473(seed: number, size: number): Item1473[] {
  const items: Item1473[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 921) % 997 });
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

export function Component1473({ id, depth, className, onSelect, label = 'Component 1473', initialMode = Mode1473.Compact }: Component1473Props) {
  const [mode, setMode] = useState<Mode1473>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1473(921, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1473.Compact ? Mode1473.Expanded : Mode1473.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1473.Hidden) return null;

  return (
    <section className={classNames('component-1473', className, mode === Mode1473.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1473.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4420 id={id + '-4420'} depth={depth + 1} onSelect={onSelect} />
        <Component4421 id={id + '-4421'} depth={depth + 1} onSelect={onSelect} />
        <Component4422 id={id + '-4422'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
