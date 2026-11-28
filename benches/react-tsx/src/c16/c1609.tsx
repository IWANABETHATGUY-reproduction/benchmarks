import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4828 } from '../c48/c4828';
import { Component4829 } from '../c48/c4829';
import { Component4830 } from '../c48/c4830';

interface Item1609<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1609 { Compact, Expanded, Hidden }

export interface Component1609Props extends BaseProps {
  label?: string;
  initialMode?: Mode1609;
  children?: ReactNode;
}

function computeItems1609(seed: number, size: number): Item1609[] {
  const items: Item1609[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 178) % 997 });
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

export function Component1609({ id, depth, className, onSelect, label = 'Component 1609', initialMode = Mode1609.Compact }: Component1609Props) {
  const [mode, setMode] = useState<Mode1609>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1609(178, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1609.Compact ? Mode1609.Expanded : Mode1609.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1609.Hidden) return null;

  return (
    <section className={classNames('component-1609', className, mode === Mode1609.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1609.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4828 id={id + '-4828'} depth={depth + 1} onSelect={onSelect} />
        <Component4829 id={id + '-4829'} depth={depth + 1} onSelect={onSelect} />
        <Component4830 id={id + '-4830'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
