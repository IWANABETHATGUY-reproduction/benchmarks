import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3115 } from '../c31/c3115';
import { Component3116 } from '../c31/c3116';
import { Component3117 } from '../c31/c3117';

interface Item1038<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1038 { Compact, Expanded, Hidden }

export interface Component1038Props extends BaseProps {
  label?: string;
  initialMode?: Mode1038;
  children?: ReactNode;
}

function computeItems1038(seed: number, size: number): Item1038[] {
  const items: Item1038[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 231) % 997 });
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

export function Component1038({ id, depth, className, onSelect, label = 'Component 1038', initialMode = Mode1038.Compact }: Component1038Props) {
  const [mode, setMode] = useState<Mode1038>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1038(231, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1038.Compact ? Mode1038.Expanded : Mode1038.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1038.Hidden) return null;

  return (
    <section className={classNames('component-1038', className, mode === Mode1038.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1038.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3115 id={id + '-3115'} depth={depth + 1} onSelect={onSelect} />
        <Component3116 id={id + '-3116'} depth={depth + 1} onSelect={onSelect} />
        <Component3117 id={id + '-3117'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
