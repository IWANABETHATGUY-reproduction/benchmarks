import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3556 } from '../c35/c3556';
import { Component3557 } from '../c35/c3557';
import { Component3558 } from '../c35/c3558';

interface Item1185<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1185 { Compact, Expanded, Hidden }

export interface Component1185Props extends BaseProps {
  label?: string;
  initialMode?: Mode1185;
  children?: ReactNode;
}

function computeItems1185(seed: number, size: number): Item1185[] {
  const items: Item1185[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 447) % 997 });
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

export function Component1185({ id, depth, className, onSelect, label = 'Component 1185', initialMode = Mode1185.Compact }: Component1185Props) {
  const [mode, setMode] = useState<Mode1185>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1185(447, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1185.Compact ? Mode1185.Expanded : Mode1185.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1185.Hidden) return null;

  return (
    <section className={classNames('component-1185', className, mode === Mode1185.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1185.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3556 id={id + '-3556'} depth={depth + 1} onSelect={onSelect} />
        <Component3557 id={id + '-3557'} depth={depth + 1} onSelect={onSelect} />
        <Component3558 id={id + '-3558'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
