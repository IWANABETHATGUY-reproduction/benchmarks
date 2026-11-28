import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4300 } from '../c43/c4300';
import { Component4301 } from '../c43/c4301';
import { Component4302 } from '../c43/c4302';

interface Item1433<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1433 { Compact, Expanded, Hidden }

export interface Component1433Props extends BaseProps {
  label?: string;
  initialMode?: Mode1433;
  children?: ReactNode;
}

function computeItems1433(seed: number, size: number): Item1433[] {
  const items: Item1433[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 781) % 997 });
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

export function Component1433({ id, depth, className, onSelect, label = 'Component 1433', initialMode = Mode1433.Compact }: Component1433Props) {
  const [mode, setMode] = useState<Mode1433>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1433(781, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1433.Compact ? Mode1433.Expanded : Mode1433.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1433.Hidden) return null;

  return (
    <section className={classNames('component-1433', className, mode === Mode1433.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1433.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4300 id={id + '-4300'} depth={depth + 1} onSelect={onSelect} />
        <Component4301 id={id + '-4301'} depth={depth + 1} onSelect={onSelect} />
        <Component4302 id={id + '-4302'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
