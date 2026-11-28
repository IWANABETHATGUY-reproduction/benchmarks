import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component313 } from '../c3/c313';
import { Component314 } from '../c3/c314';
import { Component315 } from '../c3/c315';

interface Item104<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode104 { Compact, Expanded, Hidden }

export interface Component104Props extends BaseProps {
  label?: string;
  initialMode?: Mode104;
  children?: ReactNode;
}

function computeItems104(seed: number, size: number): Item104[] {
  const items: Item104[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 211) % 997 });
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

export function Component104({ id, depth, className, onSelect, label = 'Component 104', initialMode = Mode104.Compact }: Component104Props) {
  const [mode, setMode] = useState<Mode104>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems104(211, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode104.Compact ? Mode104.Expanded : Mode104.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode104.Hidden) return null;

  return (
    <section className={classNames('component-104', className, mode === Mode104.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode104.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component313 id={id + '-313'} depth={depth + 1} onSelect={onSelect} />
        <Component314 id={id + '-314'} depth={depth + 1} onSelect={onSelect} />
        <Component315 id={id + '-315'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
