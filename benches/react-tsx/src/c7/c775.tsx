import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2326 } from '../c23/c2326';
import { Component2327 } from '../c23/c2327';
import { Component2328 } from '../c23/c2328';

interface Item775<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode775 { Compact, Expanded, Hidden }

export interface Component775Props extends BaseProps {
  label?: string;
  initialMode?: Mode775;
  children?: ReactNode;
}

function computeItems775(seed: number, size: number): Item775[] {
  const items: Item775[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 801) % 997 });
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

export function Component775({ id, depth, className, onSelect, label = 'Component 775', initialMode = Mode775.Compact }: Component775Props) {
  const [mode, setMode] = useState<Mode775>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems775(801, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode775.Compact ? Mode775.Expanded : Mode775.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode775.Hidden) return null;

  return (
    <section className={classNames('component-775', className, mode === Mode775.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode775.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2326 id={id + '-2326'} depth={depth + 1} onSelect={onSelect} />
        <Component2327 id={id + '-2327'} depth={depth + 1} onSelect={onSelect} />
        <Component2328 id={id + '-2328'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
