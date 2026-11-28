import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component757 } from '../c7/c757';
import { Component758 } from '../c7/c758';
import { Component759 } from '../c7/c759';

interface Item252<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode252 { Compact, Expanded, Hidden }

export interface Component252Props extends BaseProps {
  label?: string;
  initialMode?: Mode252;
  children?: ReactNode;
}

function computeItems252(seed: number, size: number): Item252[] {
  const items: Item252[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 874) % 997 });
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

export function Component252({ id, depth, className, onSelect, label = 'Component 252', initialMode = Mode252.Compact }: Component252Props) {
  const [mode, setMode] = useState<Mode252>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems252(874, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode252.Compact ? Mode252.Expanded : Mode252.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode252.Hidden) return null;

  return (
    <section className={classNames('component-252', className, mode === Mode252.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode252.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component757 id={id + '-757'} depth={depth + 1} onSelect={onSelect} />
        <Component758 id={id + '-758'} depth={depth + 1} onSelect={onSelect} />
        <Component759 id={id + '-759'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
