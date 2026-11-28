import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1378 } from '../c13/c1378';
import { Component1379 } from '../c13/c1379';
import { Component1380 } from '../c13/c1380';

interface Item459<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode459 { Compact, Expanded, Hidden }

export interface Component459Props extends BaseProps {
  label?: string;
  initialMode?: Mode459;
  children?: ReactNode;
}

function computeItems459(seed: number, size: number): Item459[] {
  const items: Item459[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 981) % 997 });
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

export function Component459({ id, depth, className, onSelect, label = 'Component 459', initialMode = Mode459.Compact }: Component459Props) {
  const [mode, setMode] = useState<Mode459>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems459(981, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode459.Compact ? Mode459.Expanded : Mode459.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode459.Hidden) return null;

  return (
    <section className={classNames('component-459', className, mode === Mode459.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode459.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1378 id={id + '-1378'} depth={depth + 1} onSelect={onSelect} />
        <Component1379 id={id + '-1379'} depth={depth + 1} onSelect={onSelect} />
        <Component1380 id={id + '-1380'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
