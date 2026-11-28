import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4132 } from '../c41/c4132';
import { Component4133 } from '../c41/c4133';
import { Component4134 } from '../c41/c4134';

interface Item1377<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1377 { Compact, Expanded, Hidden }

export interface Component1377Props extends BaseProps {
  label?: string;
  initialMode?: Mode1377;
  children?: ReactNode;
}

function computeItems1377(seed: number, size: number): Item1377[] {
  const items: Item1377[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 900) % 997 });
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

export function Component1377({ id, depth, className, onSelect, label = 'Component 1377', initialMode = Mode1377.Compact }: Component1377Props) {
  const [mode, setMode] = useState<Mode1377>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1377(900, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1377.Compact ? Mode1377.Expanded : Mode1377.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1377.Hidden) return null;

  return (
    <section className={classNames('component-1377', className, mode === Mode1377.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1377.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4132 id={id + '-4132'} depth={depth + 1} onSelect={onSelect} />
        <Component4133 id={id + '-4133'} depth={depth + 1} onSelect={onSelect} />
        <Component4134 id={id + '-4134'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
