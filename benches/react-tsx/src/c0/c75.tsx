import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component226 } from '../c2/c226';
import { Component227 } from '../c2/c227';
import { Component228 } from '../c2/c228';

interface Item75<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode75 { Compact, Expanded, Hidden }

export interface Component75Props extends BaseProps {
  label?: string;
  initialMode?: Mode75;
  children?: ReactNode;
}

function computeItems75(seed: number, size: number): Item75[] {
  const items: Item75[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 163) % 997 });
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

export function Component75({ id, depth, className, onSelect, label = 'Component 75', initialMode = Mode75.Compact }: Component75Props) {
  const [mode, setMode] = useState<Mode75>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems75(163, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode75.Compact ? Mode75.Expanded : Mode75.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode75.Hidden) return null;

  return (
    <section className={classNames('component-75', className, mode === Mode75.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode75.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component226 id={id + '-226'} depth={depth + 1} onSelect={onSelect} />
        <Component227 id={id + '-227'} depth={depth + 1} onSelect={onSelect} />
        <Component228 id={id + '-228'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
