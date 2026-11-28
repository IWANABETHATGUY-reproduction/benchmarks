import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3592 } from '../c35/c3592';
import { Component3593 } from '../c35/c3593';
import { Component3594 } from '../c35/c3594';

interface Item1197<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1197 { Compact, Expanded, Hidden }

export interface Component1197Props extends BaseProps {
  label?: string;
  initialMode?: Mode1197;
  children?: ReactNode;
}

function computeItems1197(seed: number, size: number): Item1197[] {
  const items: Item1197[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 437) % 997 });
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

export function Component1197({ id, depth, className, onSelect, label = 'Component 1197', initialMode = Mode1197.Compact }: Component1197Props) {
  const [mode, setMode] = useState<Mode1197>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1197(437, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1197.Compact ? Mode1197.Expanded : Mode1197.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1197.Hidden) return null;

  return (
    <section className={classNames('component-1197', className, mode === Mode1197.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1197.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3592 id={id + '-3592'} depth={depth + 1} onSelect={onSelect} />
        <Component3593 id={id + '-3593'} depth={depth + 1} onSelect={onSelect} />
        <Component3594 id={id + '-3594'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
