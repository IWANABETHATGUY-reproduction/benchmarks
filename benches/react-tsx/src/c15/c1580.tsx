import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4741 } from '../c47/c4741';
import { Component4742 } from '../c47/c4742';
import { Component4743 } from '../c47/c4743';

interface Item1580<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1580 { Compact, Expanded, Hidden }

export interface Component1580Props extends BaseProps {
  label?: string;
  initialMode?: Mode1580;
  children?: ReactNode;
}

function computeItems1580(seed: number, size: number): Item1580[] {
  const items: Item1580[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 863) % 997 });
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

export function Component1580({ id, depth, className, onSelect, label = 'Component 1580', initialMode = Mode1580.Compact }: Component1580Props) {
  const [mode, setMode] = useState<Mode1580>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1580(863, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1580.Compact ? Mode1580.Expanded : Mode1580.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1580.Hidden) return null;

  return (
    <section className={classNames('component-1580', className, mode === Mode1580.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1580.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4741 id={id + '-4741'} depth={depth + 1} onSelect={onSelect} />
        <Component4742 id={id + '-4742'} depth={depth + 1} onSelect={onSelect} />
        <Component4743 id={id + '-4743'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
