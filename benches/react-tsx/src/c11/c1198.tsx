import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3595 } from '../c35/c3595';
import { Component3596 } from '../c35/c3596';
import { Component3597 } from '../c35/c3597';

interface Item1198<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1198 { Compact, Expanded, Hidden }

export interface Component1198Props extends BaseProps {
  label?: string;
  initialMode?: Mode1198;
  children?: ReactNode;
}

function computeItems1198(seed: number, size: number): Item1198[] {
  const items: Item1198[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 177) % 997 });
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

export function Component1198({ id, depth, className, onSelect, label = 'Component 1198', initialMode = Mode1198.Compact }: Component1198Props) {
  const [mode, setMode] = useState<Mode1198>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1198(177, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1198.Compact ? Mode1198.Expanded : Mode1198.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1198.Hidden) return null;

  return (
    <section className={classNames('component-1198', className, mode === Mode1198.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1198.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3595 id={id + '-3595'} depth={depth + 1} onSelect={onSelect} />
        <Component3596 id={id + '-3596'} depth={depth + 1} onSelect={onSelect} />
        <Component3597 id={id + '-3597'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
