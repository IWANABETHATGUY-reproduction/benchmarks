import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1258 } from '../c12/c1258';
import { Component1259 } from '../c12/c1259';
import { Component1260 } from '../c12/c1260';

interface Item419<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode419 { Compact, Expanded, Hidden }

export interface Component419Props extends BaseProps {
  label?: string;
  initialMode?: Mode419;
  children?: ReactNode;
}

function computeItems419(seed: number, size: number): Item419[] {
  const items: Item419[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 394) % 997 });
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

export function Component419({ id, depth, className, onSelect, label = 'Component 419', initialMode = Mode419.Compact }: Component419Props) {
  const [mode, setMode] = useState<Mode419>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems419(394, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode419.Compact ? Mode419.Expanded : Mode419.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode419.Hidden) return null;

  return (
    <section className={classNames('component-419', className, mode === Mode419.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode419.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1258 id={id + '-1258'} depth={depth + 1} onSelect={onSelect} />
        <Component1259 id={id + '-1259'} depth={depth + 1} onSelect={onSelect} />
        <Component1260 id={id + '-1260'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
