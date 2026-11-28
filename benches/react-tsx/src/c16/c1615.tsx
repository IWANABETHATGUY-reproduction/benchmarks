import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4846 } from '../c48/c4846';
import { Component4847 } from '../c48/c4847';
import { Component4848 } from '../c48/c4848';

interface Item1615<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1615 { Compact, Expanded, Hidden }

export interface Component1615Props extends BaseProps {
  label?: string;
  initialMode?: Mode1615;
  children?: ReactNode;
}

function computeItems1615(seed: number, size: number): Item1615[] {
  const items: Item1615[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 932) % 997 });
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

export function Component1615({ id, depth, className, onSelect, label = 'Component 1615', initialMode = Mode1615.Compact }: Component1615Props) {
  const [mode, setMode] = useState<Mode1615>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1615(932, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1615.Compact ? Mode1615.Expanded : Mode1615.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1615.Hidden) return null;

  return (
    <section className={classNames('component-1615', className, mode === Mode1615.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1615.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4846 id={id + '-4846'} depth={depth + 1} onSelect={onSelect} />
        <Component4847 id={id + '-4847'} depth={depth + 1} onSelect={onSelect} />
        <Component4848 id={id + '-4848'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
