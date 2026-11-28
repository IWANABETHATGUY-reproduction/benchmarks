import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3553 } from '../c35/c3553';
import { Component3554 } from '../c35/c3554';
import { Component3555 } from '../c35/c3555';

interface Item1184<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1184 { Compact, Expanded, Hidden }

export interface Component1184Props extends BaseProps {
  label?: string;
  initialMode?: Mode1184;
  children?: ReactNode;
}

function computeItems1184(seed: number, size: number): Item1184[] {
  const items: Item1184[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 709) % 997 });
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

export function Component1184({ id, depth, className, onSelect, label = 'Component 1184', initialMode = Mode1184.Compact }: Component1184Props) {
  const [mode, setMode] = useState<Mode1184>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1184(709, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1184.Compact ? Mode1184.Expanded : Mode1184.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1184.Hidden) return null;

  return (
    <section className={classNames('component-1184', className, mode === Mode1184.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1184.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3553 id={id + '-3553'} depth={depth + 1} onSelect={onSelect} />
        <Component3554 id={id + '-3554'} depth={depth + 1} onSelect={onSelect} />
        <Component3555 id={id + '-3555'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
