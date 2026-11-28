import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4501 } from '../c45/c4501';
import { Component4502 } from '../c45/c4502';
import { Component4503 } from '../c45/c4503';

interface Item1500<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1500 { Compact, Expanded, Hidden }

export interface Component1500Props extends BaseProps {
  label?: string;
  initialMode?: Mode1500;
  children?: ReactNode;
}

function computeItems1500(seed: number, size: number): Item1500[] {
  const items: Item1500[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 206) % 997 });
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

export function Component1500({ id, depth, className, onSelect, label = 'Component 1500', initialMode = Mode1500.Compact }: Component1500Props) {
  const [mode, setMode] = useState<Mode1500>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1500(206, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1500.Compact ? Mode1500.Expanded : Mode1500.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1500.Hidden) return null;

  return (
    <section className={classNames('component-1500', className, mode === Mode1500.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1500.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4501 id={id + '-4501'} depth={depth + 1} onSelect={onSelect} />
        <Component4502 id={id + '-4502'} depth={depth + 1} onSelect={onSelect} />
        <Component4503 id={id + '-4503'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
