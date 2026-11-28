import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2539 } from '../c25/c2539';
import { Component2540 } from '../c25/c2540';
import { Component2541 } from '../c25/c2541';

interface Item846<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode846 { Compact, Expanded, Hidden }

export interface Component846Props extends BaseProps {
  label?: string;
  initialMode?: Mode846;
  children?: ReactNode;
}

function computeItems846(seed: number, size: number): Item846[] {
  const items: Item846[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 578) % 997 });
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

export function Component846({ id, depth, className, onSelect, label = 'Component 846', initialMode = Mode846.Compact }: Component846Props) {
  const [mode, setMode] = useState<Mode846>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems846(578, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode846.Compact ? Mode846.Expanded : Mode846.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode846.Hidden) return null;

  return (
    <section className={classNames('component-846', className, mode === Mode846.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode846.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2539 id={id + '-2539'} depth={depth + 1} onSelect={onSelect} />
        <Component2540 id={id + '-2540'} depth={depth + 1} onSelect={onSelect} />
        <Component2541 id={id + '-2541'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
