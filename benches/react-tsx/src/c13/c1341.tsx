import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4024 } from '../c40/c4024';
import { Component4025 } from '../c40/c4025';
import { Component4026 } from '../c40/c4026';

interface Item1341<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1341 { Compact, Expanded, Hidden }

export interface Component1341Props extends BaseProps {
  label?: string;
  initialMode?: Mode1341;
  children?: ReactNode;
}

function computeItems1341(seed: number, size: number): Item1341[] {
  const items: Item1341[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 435) % 997 });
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

export function Component1341({ id, depth, className, onSelect, label = 'Component 1341', initialMode = Mode1341.Compact }: Component1341Props) {
  const [mode, setMode] = useState<Mode1341>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1341(435, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1341.Compact ? Mode1341.Expanded : Mode1341.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1341.Hidden) return null;

  return (
    <section className={classNames('component-1341', className, mode === Mode1341.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1341.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4024 id={id + '-4024'} depth={depth + 1} onSelect={onSelect} />
        <Component4025 id={id + '-4025'} depth={depth + 1} onSelect={onSelect} />
        <Component4026 id={id + '-4026'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
