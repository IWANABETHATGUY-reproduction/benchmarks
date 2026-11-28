import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3037 } from '../c30/c3037';
import { Component3038 } from '../c30/c3038';
import { Component3039 } from '../c30/c3039';

interface Item1012<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1012 { Compact, Expanded, Hidden }

export interface Component1012Props extends BaseProps {
  label?: string;
  initialMode?: Mode1012;
  children?: ReactNode;
}

function computeItems1012(seed: number, size: number): Item1012[] {
  const items: Item1012[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 753) % 997 });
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

export function Component1012({ id, depth, className, onSelect, label = 'Component 1012', initialMode = Mode1012.Compact }: Component1012Props) {
  const [mode, setMode] = useState<Mode1012>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1012(753, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1012.Compact ? Mode1012.Expanded : Mode1012.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1012.Hidden) return null;

  return (
    <section className={classNames('component-1012', className, mode === Mode1012.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1012.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3037 id={id + '-3037'} depth={depth + 1} onSelect={onSelect} />
        <Component3038 id={id + '-3038'} depth={depth + 1} onSelect={onSelect} />
        <Component3039 id={id + '-3039'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
