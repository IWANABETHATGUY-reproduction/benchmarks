import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component466 } from '../c4/c466';
import { Component467 } from '../c4/c467';
import { Component468 } from '../c4/c468';

interface Item155<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode155 { Compact, Expanded, Hidden }

export interface Component155Props extends BaseProps {
  label?: string;
  initialMode?: Mode155;
  children?: ReactNode;
}

function computeItems155(seed: number, size: number): Item155[] {
  const items: Item155[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 344) % 997 });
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

export function Component155({ id, depth, className, onSelect, label = 'Component 155', initialMode = Mode155.Compact }: Component155Props) {
  const [mode, setMode] = useState<Mode155>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems155(344, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode155.Compact ? Mode155.Expanded : Mode155.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode155.Hidden) return null;

  return (
    <section className={classNames('component-155', className, mode === Mode155.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode155.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component466 id={id + '-466'} depth={depth + 1} onSelect={onSelect} />
        <Component467 id={id + '-467'} depth={depth + 1} onSelect={onSelect} />
        <Component468 id={id + '-468'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
