import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3046 } from '../c30/c3046';
import { Component3047 } from '../c30/c3047';
import { Component3048 } from '../c30/c3048';

interface Item1015<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1015 { Compact, Expanded, Hidden }

export interface Component1015Props extends BaseProps {
  label?: string;
  initialMode?: Mode1015;
  children?: ReactNode;
}

function computeItems1015(seed: number, size: number): Item1015[] {
  const items: Item1015[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 423) % 997 });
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

export function Component1015({ id, depth, className, onSelect, label = 'Component 1015', initialMode = Mode1015.Compact }: Component1015Props) {
  const [mode, setMode] = useState<Mode1015>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1015(423, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1015.Compact ? Mode1015.Expanded : Mode1015.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1015.Hidden) return null;

  return (
    <section className={classNames('component-1015', className, mode === Mode1015.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1015.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3046 id={id + '-3046'} depth={depth + 1} onSelect={onSelect} />
        <Component3047 id={id + '-3047'} depth={depth + 1} onSelect={onSelect} />
        <Component3048 id={id + '-3048'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
