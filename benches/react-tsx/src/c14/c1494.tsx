import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4483 } from '../c44/c4483';
import { Component4484 } from '../c44/c4484';
import { Component4485 } from '../c44/c4485';

interface Item1494<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1494 { Compact, Expanded, Hidden }

export interface Component1494Props extends BaseProps {
  label?: string;
  initialMode?: Mode1494;
  children?: ReactNode;
}

function computeItems1494(seed: number, size: number): Item1494[] {
  const items: Item1494[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 919) % 997 });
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

export function Component1494({ id, depth, className, onSelect, label = 'Component 1494', initialMode = Mode1494.Compact }: Component1494Props) {
  const [mode, setMode] = useState<Mode1494>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1494(919, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1494.Compact ? Mode1494.Expanded : Mode1494.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1494.Hidden) return null;

  return (
    <section className={classNames('component-1494', className, mode === Mode1494.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1494.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4483 id={id + '-4483'} depth={depth + 1} onSelect={onSelect} />
        <Component4484 id={id + '-4484'} depth={depth + 1} onSelect={onSelect} />
        <Component4485 id={id + '-4485'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
