import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4624 } from '../c46/c4624';
import { Component4625 } from '../c46/c4625';
import { Component4626 } from '../c46/c4626';

interface Item1541<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1541 { Compact, Expanded, Hidden }

export interface Component1541Props extends BaseProps {
  label?: string;
  initialMode?: Mode1541;
  children?: ReactNode;
}

function computeItems1541(seed: number, size: number): Item1541[] {
  const items: Item1541[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 40) % 997 });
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

export function Component1541({ id, depth, className, onSelect, label = 'Component 1541', initialMode = Mode1541.Compact }: Component1541Props) {
  const [mode, setMode] = useState<Mode1541>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1541(40, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1541.Compact ? Mode1541.Expanded : Mode1541.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1541.Hidden) return null;

  return (
    <section className={classNames('component-1541', className, mode === Mode1541.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1541.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4624 id={id + '-4624'} depth={depth + 1} onSelect={onSelect} />
        <Component4625 id={id + '-4625'} depth={depth + 1} onSelect={onSelect} />
        <Component4626 id={id + '-4626'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
