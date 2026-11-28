import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component130 } from '../c1/c130';
import { Component131 } from '../c1/c131';
import { Component132 } from '../c1/c132';

interface Item43<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode43 { Compact, Expanded, Hidden }

export interface Component43Props extends BaseProps {
  label?: string;
  initialMode?: Mode43;
  children?: ReactNode;
}

function computeItems43(seed: number, size: number): Item43[] {
  const items: Item43[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 726) % 997 });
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

export function Component43({ id, depth, className, onSelect, label = 'Component 43', initialMode = Mode43.Compact }: Component43Props) {
  const [mode, setMode] = useState<Mode43>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems43(726, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode43.Compact ? Mode43.Expanded : Mode43.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode43.Hidden) return null;

  return (
    <section className={classNames('component-43', className, mode === Mode43.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode43.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component130 id={id + '-130'} depth={depth + 1} onSelect={onSelect} />
        <Component131 id={id + '-131'} depth={depth + 1} onSelect={onSelect} />
        <Component132 id={id + '-132'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
