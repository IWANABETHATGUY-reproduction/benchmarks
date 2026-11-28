import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3910 } from '../c39/c3910';
import { Component3911 } from '../c39/c3911';
import { Component3912 } from '../c39/c3912';

interface Item1303<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1303 { Compact, Expanded, Hidden }

export interface Component1303Props extends BaseProps {
  label?: string;
  initialMode?: Mode1303;
  children?: ReactNode;
}

function computeItems1303(seed: number, size: number): Item1303[] {
  const items: Item1303[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 675) % 997 });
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

export function Component1303({ id, depth, className, onSelect, label = 'Component 1303', initialMode = Mode1303.Compact }: Component1303Props) {
  const [mode, setMode] = useState<Mode1303>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1303(675, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1303.Compact ? Mode1303.Expanded : Mode1303.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1303.Hidden) return null;

  return (
    <section className={classNames('component-1303', className, mode === Mode1303.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1303.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3910 id={id + '-3910'} depth={depth + 1} onSelect={onSelect} />
        <Component3911 id={id + '-3911'} depth={depth + 1} onSelect={onSelect} />
        <Component3912 id={id + '-3912'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
