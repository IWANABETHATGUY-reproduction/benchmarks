import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2509 } from '../c25/c2509';
import { Component2510 } from '../c25/c2510';
import { Component2511 } from '../c25/c2511';

interface Item836<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode836 { Compact, Expanded, Hidden }

export interface Component836Props extends BaseProps {
  label?: string;
  initialMode?: Mode836;
  children?: ReactNode;
}

function computeItems836(seed: number, size: number): Item836[] {
  const items: Item836[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 904) % 997 });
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

export function Component836({ id, depth, className, onSelect, label = 'Component 836', initialMode = Mode836.Compact }: Component836Props) {
  const [mode, setMode] = useState<Mode836>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems836(904, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode836.Compact ? Mode836.Expanded : Mode836.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode836.Hidden) return null;

  return (
    <section className={classNames('component-836', className, mode === Mode836.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode836.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2509 id={id + '-2509'} depth={depth + 1} onSelect={onSelect} />
        <Component2510 id={id + '-2510'} depth={depth + 1} onSelect={onSelect} />
        <Component2511 id={id + '-2511'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
