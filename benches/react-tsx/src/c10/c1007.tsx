import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3022 } from '../c30/c3022';
import { Component3023 } from '../c30/c3023';
import { Component3024 } from '../c30/c3024';

interface Item1007<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1007 { Compact, Expanded, Hidden }

export interface Component1007Props extends BaseProps {
  label?: string;
  initialMode?: Mode1007;
  children?: ReactNode;
}

function computeItems1007(seed: number, size: number): Item1007[] {
  const items: Item1007[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 224) % 997 });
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

export function Component1007({ id, depth, className, onSelect, label = 'Component 1007', initialMode = Mode1007.Compact }: Component1007Props) {
  const [mode, setMode] = useState<Mode1007>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1007(224, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1007.Compact ? Mode1007.Expanded : Mode1007.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1007.Hidden) return null;

  return (
    <section className={classNames('component-1007', className, mode === Mode1007.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1007.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3022 id={id + '-3022'} depth={depth + 1} onSelect={onSelect} />
        <Component3023 id={id + '-3023'} depth={depth + 1} onSelect={onSelect} />
        <Component3024 id={id + '-3024'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
