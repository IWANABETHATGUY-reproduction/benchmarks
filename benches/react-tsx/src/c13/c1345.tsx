import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4036 } from '../c40/c4036';
import { Component4037 } from '../c40/c4037';
import { Component4038 } from '../c40/c4038';

interface Item1345<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1345 { Compact, Expanded, Hidden }

export interface Component1345Props extends BaseProps {
  label?: string;
  initialMode?: Mode1345;
  children?: ReactNode;
}

function computeItems1345(seed: number, size: number): Item1345[] {
  const items: Item1345[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 811) % 997 });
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

export function Component1345({ id, depth, className, onSelect, label = 'Component 1345', initialMode = Mode1345.Compact }: Component1345Props) {
  const [mode, setMode] = useState<Mode1345>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1345(811, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1345.Compact ? Mode1345.Expanded : Mode1345.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1345.Hidden) return null;

  return (
    <section className={classNames('component-1345', className, mode === Mode1345.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1345.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4036 id={id + '-4036'} depth={depth + 1} onSelect={onSelect} />
        <Component4037 id={id + '-4037'} depth={depth + 1} onSelect={onSelect} />
        <Component4038 id={id + '-4038'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
