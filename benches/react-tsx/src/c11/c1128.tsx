import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3385 } from '../c33/c3385';
import { Component3386 } from '../c33/c3386';
import { Component3387 } from '../c33/c3387';

interface Item1128<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1128 { Compact, Expanded, Hidden }

export interface Component1128Props extends BaseProps {
  label?: string;
  initialMode?: Mode1128;
  children?: ReactNode;
}

function computeItems1128(seed: number, size: number): Item1128[] {
  const items: Item1128[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 170) % 997 });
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

export function Component1128({ id, depth, className, onSelect, label = 'Component 1128', initialMode = Mode1128.Compact }: Component1128Props) {
  const [mode, setMode] = useState<Mode1128>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1128(170, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1128.Compact ? Mode1128.Expanded : Mode1128.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1128.Hidden) return null;

  return (
    <section className={classNames('component-1128', className, mode === Mode1128.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1128.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3385 id={id + '-3385'} depth={depth + 1} onSelect={onSelect} />
        <Component3386 id={id + '-3386'} depth={depth + 1} onSelect={onSelect} />
        <Component3387 id={id + '-3387'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
