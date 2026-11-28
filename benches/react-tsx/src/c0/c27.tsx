import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component82 } from './c82';
import { Component83 } from './c83';
import { Component84 } from './c84';

interface Item27<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode27 { Compact, Expanded, Hidden }

export interface Component27Props extends BaseProps {
  label?: string;
  initialMode?: Mode27;
  children?: ReactNode;
}

function computeItems27(seed: number, size: number): Item27[] {
  const items: Item27[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 205) % 997 });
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

export function Component27({ id, depth, className, onSelect, label = 'Component 27', initialMode = Mode27.Compact }: Component27Props) {
  const [mode, setMode] = useState<Mode27>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems27(205, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode27.Compact ? Mode27.Expanded : Mode27.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode27.Hidden) return null;

  return (
    <section className={classNames('component-27', className, mode === Mode27.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode27.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component82 id={id + '-82'} depth={depth + 1} onSelect={onSelect} />
        <Component83 id={id + '-83'} depth={depth + 1} onSelect={onSelect} />
        <Component84 id={id + '-84'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
