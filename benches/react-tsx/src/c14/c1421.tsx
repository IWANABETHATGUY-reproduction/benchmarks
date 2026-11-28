import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4264 } from '../c42/c4264';
import { Component4265 } from '../c42/c4265';
import { Component4266 } from '../c42/c4266';

interface Item1421<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1421 { Compact, Expanded, Hidden }

export interface Component1421Props extends BaseProps {
  label?: string;
  initialMode?: Mode1421;
  children?: ReactNode;
}

function computeItems1421(seed: number, size: number): Item1421[] {
  const items: Item1421[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 51) % 997 });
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

export function Component1421({ id, depth, className, onSelect, label = 'Component 1421', initialMode = Mode1421.Compact }: Component1421Props) {
  const [mode, setMode] = useState<Mode1421>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1421(51, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1421.Compact ? Mode1421.Expanded : Mode1421.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1421.Hidden) return null;

  return (
    <section className={classNames('component-1421', className, mode === Mode1421.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1421.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4264 id={id + '-4264'} depth={depth + 1} onSelect={onSelect} />
        <Component4265 id={id + '-4265'} depth={depth + 1} onSelect={onSelect} />
        <Component4266 id={id + '-4266'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
