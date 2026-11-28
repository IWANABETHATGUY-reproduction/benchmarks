import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4768 } from '../c47/c4768';
import { Component4769 } from '../c47/c4769';
import { Component4770 } from '../c47/c4770';

interface Item1589<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1589 { Compact, Expanded, Hidden }

export interface Component1589Props extends BaseProps {
  label?: string;
  initialMode?: Mode1589;
  children?: ReactNode;
}

function computeItems1589(seed: number, size: number): Item1589[] {
  const items: Item1589[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 94) % 997 });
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

export function Component1589({ id, depth, className, onSelect, label = 'Component 1589', initialMode = Mode1589.Compact }: Component1589Props) {
  const [mode, setMode] = useState<Mode1589>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1589(94, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1589.Compact ? Mode1589.Expanded : Mode1589.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1589.Hidden) return null;

  return (
    <section className={classNames('component-1589', className, mode === Mode1589.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1589.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4768 id={id + '-4768'} depth={depth + 1} onSelect={onSelect} />
        <Component4769 id={id + '-4769'} depth={depth + 1} onSelect={onSelect} />
        <Component4770 id={id + '-4770'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
