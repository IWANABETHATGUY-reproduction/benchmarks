import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component193 } from '../c1/c193';
import { Component194 } from '../c1/c194';
import { Component195 } from '../c1/c195';

interface Item64<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode64 { Compact, Expanded, Hidden }

export interface Component64Props extends BaseProps {
  label?: string;
  initialMode?: Mode64;
  children?: ReactNode;
}

function computeItems64(seed: number, size: number): Item64[] {
  const items: Item64[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 868) % 997 });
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

export function Component64({ id, depth, className, onSelect, label = 'Component 64', initialMode = Mode64.Compact }: Component64Props) {
  const [mode, setMode] = useState<Mode64>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems64(868, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode64.Compact ? Mode64.Expanded : Mode64.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode64.Hidden) return null;

  return (
    <section className={classNames('component-64', className, mode === Mode64.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode64.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component193 id={id + '-193'} depth={depth + 1} onSelect={onSelect} />
        <Component194 id={id + '-194'} depth={depth + 1} onSelect={onSelect} />
        <Component195 id={id + '-195'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
