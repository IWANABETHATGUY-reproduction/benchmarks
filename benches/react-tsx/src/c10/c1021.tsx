import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3064 } from '../c30/c3064';
import { Component3065 } from '../c30/c3065';
import { Component3066 } from '../c30/c3066';

interface Item1021<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1021 { Compact, Expanded, Hidden }

export interface Component1021Props extends BaseProps {
  label?: string;
  initialMode?: Mode1021;
  children?: ReactNode;
}

function computeItems1021(seed: number, size: number): Item1021[] {
  const items: Item1021[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 214) % 997 });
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

export function Component1021({ id, depth, className, onSelect, label = 'Component 1021', initialMode = Mode1021.Compact }: Component1021Props) {
  const [mode, setMode] = useState<Mode1021>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1021(214, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1021.Compact ? Mode1021.Expanded : Mode1021.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1021.Hidden) return null;

  return (
    <section className={classNames('component-1021', className, mode === Mode1021.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1021.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3064 id={id + '-3064'} depth={depth + 1} onSelect={onSelect} />
        <Component3065 id={id + '-3065'} depth={depth + 1} onSelect={onSelect} />
        <Component3066 id={id + '-3066'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
