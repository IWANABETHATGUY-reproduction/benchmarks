import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3475 } from '../c34/c3475';
import { Component3476 } from '../c34/c3476';
import { Component3477 } from '../c34/c3477';

interface Item1158<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1158 { Compact, Expanded, Hidden }

export interface Component1158Props extends BaseProps {
  label?: string;
  initialMode?: Mode1158;
  children?: ReactNode;
}

function computeItems1158(seed: number, size: number): Item1158[] {
  const items: Item1158[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 125) % 997 });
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

export function Component1158({ id, depth, className, onSelect, label = 'Component 1158', initialMode = Mode1158.Compact }: Component1158Props) {
  const [mode, setMode] = useState<Mode1158>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1158(125, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1158.Compact ? Mode1158.Expanded : Mode1158.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1158.Hidden) return null;

  return (
    <section className={classNames('component-1158', className, mode === Mode1158.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1158.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3475 id={id + '-3475'} depth={depth + 1} onSelect={onSelect} />
        <Component3476 id={id + '-3476'} depth={depth + 1} onSelect={onSelect} />
        <Component3477 id={id + '-3477'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
