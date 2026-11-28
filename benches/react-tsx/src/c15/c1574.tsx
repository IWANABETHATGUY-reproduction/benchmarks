import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4723 } from '../c47/c4723';
import { Component4724 } from '../c47/c4724';
import { Component4725 } from '../c47/c4725';

interface Item1574<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1574 { Compact, Expanded, Hidden }

export interface Component1574Props extends BaseProps {
  label?: string;
  initialMode?: Mode1574;
  children?: ReactNode;
}

function computeItems1574(seed: number, size: number): Item1574[] {
  const items: Item1574[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 336) % 997 });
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

export function Component1574({ id, depth, className, onSelect, label = 'Component 1574', initialMode = Mode1574.Compact }: Component1574Props) {
  const [mode, setMode] = useState<Mode1574>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1574(336, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1574.Compact ? Mode1574.Expanded : Mode1574.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1574.Hidden) return null;

  return (
    <section className={classNames('component-1574', className, mode === Mode1574.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1574.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4723 id={id + '-4723'} depth={depth + 1} onSelect={onSelect} />
        <Component4724 id={id + '-4724'} depth={depth + 1} onSelect={onSelect} />
        <Component4725 id={id + '-4725'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
