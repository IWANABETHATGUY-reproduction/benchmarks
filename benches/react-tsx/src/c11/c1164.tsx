import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3493 } from '../c34/c3493';
import { Component3494 } from '../c34/c3494';
import { Component3495 } from '../c34/c3495';

interface Item1164<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1164 { Compact, Expanded, Hidden }

export interface Component1164Props extends BaseProps {
  label?: string;
  initialMode?: Mode1164;
  children?: ReactNode;
}

function computeItems1164(seed: number, size: number): Item1164[] {
  const items: Item1164[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 249) % 997 });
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

export function Component1164({ id, depth, className, onSelect, label = 'Component 1164', initialMode = Mode1164.Compact }: Component1164Props) {
  const [mode, setMode] = useState<Mode1164>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1164(249, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1164.Compact ? Mode1164.Expanded : Mode1164.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1164.Hidden) return null;

  return (
    <section className={classNames('component-1164', className, mode === Mode1164.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1164.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3493 id={id + '-3493'} depth={depth + 1} onSelect={onSelect} />
        <Component3494 id={id + '-3494'} depth={depth + 1} onSelect={onSelect} />
        <Component3495 id={id + '-3495'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
