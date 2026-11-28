import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1360 } from '../c13/c1360';
import { Component1361 } from '../c13/c1361';
import { Component1362 } from '../c13/c1362';

interface Item453<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode453 { Compact, Expanded, Hidden }

export interface Component453Props extends BaseProps {
  label?: string;
  initialMode?: Mode453;
  children?: ReactNode;
}

function computeItems453(seed: number, size: number): Item453[] {
  const items: Item453[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 367) % 997 });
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

export function Component453({ id, depth, className, onSelect, label = 'Component 453', initialMode = Mode453.Compact }: Component453Props) {
  const [mode, setMode] = useState<Mode453>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems453(367, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode453.Compact ? Mode453.Expanded : Mode453.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode453.Hidden) return null;

  return (
    <section className={classNames('component-453', className, mode === Mode453.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode453.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1360 id={id + '-1360'} depth={depth + 1} onSelect={onSelect} />
        <Component1361 id={id + '-1361'} depth={depth + 1} onSelect={onSelect} />
        <Component1362 id={id + '-1362'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
