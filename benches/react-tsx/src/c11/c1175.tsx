import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3526 } from '../c35/c3526';
import { Component3527 } from '../c35/c3527';
import { Component3528 } from '../c35/c3528';

interface Item1175<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1175 { Compact, Expanded, Hidden }

export interface Component1175Props extends BaseProps {
  label?: string;
  initialMode?: Mode1175;
  children?: ReactNode;
}

function computeItems1175(seed: number, size: number): Item1175[] {
  const items: Item1175[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 570) % 997 });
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

export function Component1175({ id, depth, className, onSelect, label = 'Component 1175', initialMode = Mode1175.Compact }: Component1175Props) {
  const [mode, setMode] = useState<Mode1175>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1175(570, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1175.Compact ? Mode1175.Expanded : Mode1175.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1175.Hidden) return null;

  return (
    <section className={classNames('component-1175', className, mode === Mode1175.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1175.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3526 id={id + '-3526'} depth={depth + 1} onSelect={onSelect} />
        <Component3527 id={id + '-3527'} depth={depth + 1} onSelect={onSelect} />
        <Component3528 id={id + '-3528'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
