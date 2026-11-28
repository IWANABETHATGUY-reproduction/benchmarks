import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component472 } from '../c4/c472';
import { Component473 } from '../c4/c473';
import { Component474 } from '../c4/c474';

interface Item157<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode157 { Compact, Expanded, Hidden }

export interface Component157Props extends BaseProps {
  label?: string;
  initialMode?: Mode157;
  children?: ReactNode;
}

function computeItems157(seed: number, size: number): Item157[] {
  const items: Item157[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 536) % 997 });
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

export function Component157({ id, depth, className, onSelect, label = 'Component 157', initialMode = Mode157.Compact }: Component157Props) {
  const [mode, setMode] = useState<Mode157>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems157(536, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode157.Compact ? Mode157.Expanded : Mode157.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode157.Hidden) return null;

  return (
    <section className={classNames('component-157', className, mode === Mode157.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode157.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component472 id={id + '-472'} depth={depth + 1} onSelect={onSelect} />
        <Component473 id={id + '-473'} depth={depth + 1} onSelect={onSelect} />
        <Component474 id={id + '-474'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
