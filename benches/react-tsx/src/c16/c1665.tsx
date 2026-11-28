import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4996 } from '../c49/c4996';
import { Component4997 } from '../c49/c4997';
import { Component4998 } from '../c49/c4998';

interface Item1665<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1665 { Compact, Expanded, Hidden }

export interface Component1665Props extends BaseProps {
  label?: string;
  initialMode?: Mode1665;
  children?: ReactNode;
}

function computeItems1665(seed: number, size: number): Item1665[] {
  const items: Item1665[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 991) % 997 });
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

export function Component1665({ id, depth, className, onSelect, label = 'Component 1665', initialMode = Mode1665.Compact }: Component1665Props) {
  const [mode, setMode] = useState<Mode1665>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1665(991, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1665.Compact ? Mode1665.Expanded : Mode1665.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1665.Hidden) return null;

  return (
    <section className={classNames('component-1665', className, mode === Mode1665.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1665.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4996 id={id + '-4996'} depth={depth + 1} onSelect={onSelect} />
        <Component4997 id={id + '-4997'} depth={depth + 1} onSelect={onSelect} />
        <Component4998 id={id + '-4998'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
