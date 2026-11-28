import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4789 } from '../c47/c4789';
import { Component4790 } from '../c47/c4790';
import { Component4791 } from '../c47/c4791';

interface Item1596<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1596 { Compact, Expanded, Hidden }

export interface Component1596Props extends BaseProps {
  label?: string;
  initialMode?: Mode1596;
  children?: ReactNode;
}

function computeItems1596(seed: number, size: number): Item1596[] {
  const items: Item1596[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 995) % 997 });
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

export function Component1596({ id, depth, className, onSelect, label = 'Component 1596', initialMode = Mode1596.Compact }: Component1596Props) {
  const [mode, setMode] = useState<Mode1596>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1596(995, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1596.Compact ? Mode1596.Expanded : Mode1596.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1596.Hidden) return null;

  return (
    <section className={classNames('component-1596', className, mode === Mode1596.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1596.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4789 id={id + '-4789'} depth={depth + 1} onSelect={onSelect} />
        <Component4790 id={id + '-4790'} depth={depth + 1} onSelect={onSelect} />
        <Component4791 id={id + '-4791'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
