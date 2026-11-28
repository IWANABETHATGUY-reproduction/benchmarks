import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component259 } from '../c2/c259';
import { Component260 } from '../c2/c260';
import { Component261 } from '../c2/c261';

interface Item86<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode86 { Compact, Expanded, Hidden }

export interface Component86Props extends BaseProps {
  label?: string;
  initialMode?: Mode86;
  children?: ReactNode;
}

function computeItems86(seed: number, size: number): Item86[] {
  const items: Item86[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 272) % 997 });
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

export function Component86({ id, depth, className, onSelect, label = 'Component 86', initialMode = Mode86.Compact }: Component86Props) {
  const [mode, setMode] = useState<Mode86>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems86(272, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode86.Compact ? Mode86.Expanded : Mode86.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode86.Hidden) return null;

  return (
    <section className={classNames('component-86', className, mode === Mode86.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode86.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component259 id={id + '-259'} depth={depth + 1} onSelect={onSelect} />
        <Component260 id={id + '-260'} depth={depth + 1} onSelect={onSelect} />
        <Component261 id={id + '-261'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
