import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1777 } from '../c17/c1777';
import { Component1778 } from '../c17/c1778';
import { Component1779 } from '../c17/c1779';

interface Item592<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode592 { Compact, Expanded, Hidden }

export interface Component592Props extends BaseProps {
  label?: string;
  initialMode?: Mode592;
  children?: ReactNode;
}

function computeItems592(seed: number, size: number): Item592[] {
  const items: Item592[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 212) % 997 });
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

export function Component592({ id, depth, className, onSelect, label = 'Component 592', initialMode = Mode592.Compact }: Component592Props) {
  const [mode, setMode] = useState<Mode592>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems592(212, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode592.Compact ? Mode592.Expanded : Mode592.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode592.Hidden) return null;

  return (
    <section className={classNames('component-592', className, mode === Mode592.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode592.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1777 id={id + '-1777'} depth={depth + 1} onSelect={onSelect} />
        <Component1778 id={id + '-1778'} depth={depth + 1} onSelect={onSelect} />
        <Component1779 id={id + '-1779'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
