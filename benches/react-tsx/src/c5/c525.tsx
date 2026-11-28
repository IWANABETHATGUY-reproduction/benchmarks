import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1576 } from '../c15/c1576';
import { Component1577 } from '../c15/c1577';
import { Component1578 } from '../c15/c1578';

interface Item525<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode525 { Compact, Expanded, Hidden }

export interface Component525Props extends BaseProps {
  label?: string;
  initialMode?: Mode525;
  children?: ReactNode;
}

function computeItems525(seed: number, size: number): Item525[] {
  const items: Item525[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 383) % 997 });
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

export function Component525({ id, depth, className, onSelect, label = 'Component 525', initialMode = Mode525.Compact }: Component525Props) {
  const [mode, setMode] = useState<Mode525>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems525(383, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode525.Compact ? Mode525.Expanded : Mode525.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode525.Hidden) return null;

  return (
    <section className={classNames('component-525', className, mode === Mode525.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode525.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1576 id={id + '-1576'} depth={depth + 1} onSelect={onSelect} />
        <Component1577 id={id + '-1577'} depth={depth + 1} onSelect={onSelect} />
        <Component1578 id={id + '-1578'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
