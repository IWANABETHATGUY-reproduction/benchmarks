import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3979 } from '../c39/c3979';
import { Component3980 } from '../c39/c3980';
import { Component3981 } from '../c39/c3981';

interface Item1326<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1326 { Compact, Expanded, Hidden }

export interface Component1326Props extends BaseProps {
  label?: string;
  initialMode?: Mode1326;
  children?: ReactNode;
}

function computeItems1326(seed: number, size: number): Item1326[] {
  const items: Item1326[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 263) % 997 });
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

export function Component1326({ id, depth, className, onSelect, label = 'Component 1326', initialMode = Mode1326.Compact }: Component1326Props) {
  const [mode, setMode] = useState<Mode1326>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1326(263, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1326.Compact ? Mode1326.Expanded : Mode1326.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1326.Hidden) return null;

  return (
    <section className={classNames('component-1326', className, mode === Mode1326.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1326.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3979 id={id + '-3979'} depth={depth + 1} onSelect={onSelect} />
        <Component3980 id={id + '-3980'} depth={depth + 1} onSelect={onSelect} />
        <Component3981 id={id + '-3981'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
