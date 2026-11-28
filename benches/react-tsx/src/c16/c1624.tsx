import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4873 } from '../c48/c4873';
import { Component4874 } from '../c48/c4874';
import { Component4875 } from '../c48/c4875';

interface Item1624<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1624 { Compact, Expanded, Hidden }

export interface Component1624Props extends BaseProps {
  label?: string;
  initialMode?: Mode1624;
  children?: ReactNode;
}

function computeItems1624(seed: number, size: number): Item1624[] {
  const items: Item1624[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 835) % 997 });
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

export function Component1624({ id, depth, className, onSelect, label = 'Component 1624', initialMode = Mode1624.Compact }: Component1624Props) {
  const [mode, setMode] = useState<Mode1624>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1624(835, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1624.Compact ? Mode1624.Expanded : Mode1624.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1624.Hidden) return null;

  return (
    <section className={classNames('component-1624', className, mode === Mode1624.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1624.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4873 id={id + '-4873'} depth={depth + 1} onSelect={onSelect} />
        <Component4874 id={id + '-4874'} depth={depth + 1} onSelect={onSelect} />
        <Component4875 id={id + '-4875'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
