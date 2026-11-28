import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1831 } from '../c18/c1831';
import { Component1832 } from '../c18/c1832';
import { Component1833 } from '../c18/c1833';

interface Item610<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode610 { Compact, Expanded, Hidden }

export interface Component610Props extends BaseProps {
  label?: string;
  initialMode?: Mode610;
  children?: ReactNode;
}

function computeItems610(seed: number, size: number): Item610[] {
  const items: Item610[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 93) % 997 });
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

export function Component610({ id, depth, className, onSelect, label = 'Component 610', initialMode = Mode610.Compact }: Component610Props) {
  const [mode, setMode] = useState<Mode610>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems610(93, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode610.Compact ? Mode610.Expanded : Mode610.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode610.Hidden) return null;

  return (
    <section className={classNames('component-610', className, mode === Mode610.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode610.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1831 id={id + '-1831'} depth={depth + 1} onSelect={onSelect} />
        <Component1832 id={id + '-1832'} depth={depth + 1} onSelect={onSelect} />
        <Component1833 id={id + '-1833'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
