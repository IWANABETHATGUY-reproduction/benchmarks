import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4210 } from '../c42/c4210';
import { Component4211 } from '../c42/c4211';
import { Component4212 } from '../c42/c4212';

interface Item1403<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1403 { Compact, Expanded, Hidden }

export interface Component1403Props extends BaseProps {
  label?: string;
  initialMode?: Mode1403;
  children?: ReactNode;
}

function computeItems1403(seed: number, size: number): Item1403[] {
  const items: Item1403[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 661) % 997 });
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

export function Component1403({ id, depth, className, onSelect, label = 'Component 1403', initialMode = Mode1403.Compact }: Component1403Props) {
  const [mode, setMode] = useState<Mode1403>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1403(661, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1403.Compact ? Mode1403.Expanded : Mode1403.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1403.Hidden) return null;

  return (
    <section className={classNames('component-1403', className, mode === Mode1403.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1403.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4210 id={id + '-4210'} depth={depth + 1} onSelect={onSelect} />
        <Component4211 id={id + '-4211'} depth={depth + 1} onSelect={onSelect} />
        <Component4212 id={id + '-4212'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
