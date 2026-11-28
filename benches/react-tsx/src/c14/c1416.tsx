import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4249 } from '../c42/c4249';
import { Component4250 } from '../c42/c4250';
import { Component4251 } from '../c42/c4251';

interface Item1416<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1416 { Compact, Expanded, Hidden }

export interface Component1416Props extends BaseProps {
  label?: string;
  initialMode?: Mode1416;
  children?: ReactNode;
}

function computeItems1416(seed: number, size: number): Item1416[] {
  const items: Item1416[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 88) % 997 });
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

export function Component1416({ id, depth, className, onSelect, label = 'Component 1416', initialMode = Mode1416.Compact }: Component1416Props) {
  const [mode, setMode] = useState<Mode1416>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1416(88, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1416.Compact ? Mode1416.Expanded : Mode1416.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1416.Hidden) return null;

  return (
    <section className={classNames('component-1416', className, mode === Mode1416.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1416.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4249 id={id + '-4249'} depth={depth + 1} onSelect={onSelect} />
        <Component4250 id={id + '-4250'} depth={depth + 1} onSelect={onSelect} />
        <Component4251 id={id + '-4251'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
