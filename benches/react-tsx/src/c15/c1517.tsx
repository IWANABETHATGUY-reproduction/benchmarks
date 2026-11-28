import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4552 } from '../c45/c4552';
import { Component4553 } from '../c45/c4553';
import { Component4554 } from '../c45/c4554';

interface Item1517<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1517 { Compact, Expanded, Hidden }

export interface Component1517Props extends BaseProps {
  label?: string;
  initialMode?: Mode1517;
  children?: ReactNode;
}

function computeItems1517(seed: number, size: number): Item1517[] {
  const items: Item1517[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 756) % 997 });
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

export function Component1517({ id, depth, className, onSelect, label = 'Component 1517', initialMode = Mode1517.Compact }: Component1517Props) {
  const [mode, setMode] = useState<Mode1517>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1517(756, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1517.Compact ? Mode1517.Expanded : Mode1517.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1517.Hidden) return null;

  return (
    <section className={classNames('component-1517', className, mode === Mode1517.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1517.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4552 id={id + '-4552'} depth={depth + 1} onSelect={onSelect} />
        <Component4553 id={id + '-4553'} depth={depth + 1} onSelect={onSelect} />
        <Component4554 id={id + '-4554'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
