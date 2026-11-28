import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2170 } from '../c21/c2170';
import { Component2171 } from '../c21/c2171';
import { Component2172 } from '../c21/c2172';

interface Item723<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode723 { Compact, Expanded, Hidden }

export interface Component723Props extends BaseProps {
  label?: string;
  initialMode?: Mode723;
  children?: ReactNode;
}

function computeItems723(seed: number, size: number): Item723[] {
  const items: Item723[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 241) % 997 });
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

export function Component723({ id, depth, className, onSelect, label = 'Component 723', initialMode = Mode723.Compact }: Component723Props) {
  const [mode, setMode] = useState<Mode723>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems723(241, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode723.Compact ? Mode723.Expanded : Mode723.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode723.Hidden) return null;

  return (
    <section className={classNames('component-723', className, mode === Mode723.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode723.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2170 id={id + '-2170'} depth={depth + 1} onSelect={onSelect} />
        <Component2171 id={id + '-2171'} depth={depth + 1} onSelect={onSelect} />
        <Component2172 id={id + '-2172'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
