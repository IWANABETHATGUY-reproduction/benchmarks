import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4993 } from '../c49/c4993';
import { Component4994 } from '../c49/c4994';
import { Component4995 } from '../c49/c4995';

interface Item1664<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1664 { Compact, Expanded, Hidden }

export interface Component1664Props extends BaseProps {
  label?: string;
  initialMode?: Mode1664;
  children?: ReactNode;
}

function computeItems1664(seed: number, size: number): Item1664[] {
  const items: Item1664[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 16) % 997 });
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

export function Component1664({ id, depth, className, onSelect, label = 'Component 1664', initialMode = Mode1664.Compact }: Component1664Props) {
  const [mode, setMode] = useState<Mode1664>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1664(16, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1664.Compact ? Mode1664.Expanded : Mode1664.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1664.Hidden) return null;

  return (
    <section className={classNames('component-1664', className, mode === Mode1664.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1664.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4993 id={id + '-4993'} depth={depth + 1} onSelect={onSelect} />
        <Component4994 id={id + '-4994'} depth={depth + 1} onSelect={onSelect} />
        <Component4995 id={id + '-4995'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
