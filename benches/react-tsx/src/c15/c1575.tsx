import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4726 } from '../c47/c4726';
import { Component4727 } from '../c47/c4727';
import { Component4728 } from '../c47/c4728';

interface Item1575<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1575 { Compact, Expanded, Hidden }

export interface Component1575Props extends BaseProps {
  label?: string;
  initialMode?: Mode1575;
  children?: ReactNode;
}

function computeItems1575(seed: number, size: number): Item1575[] {
  const items: Item1575[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 937) % 997 });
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

export function Component1575({ id, depth, className, onSelect, label = 'Component 1575', initialMode = Mode1575.Compact }: Component1575Props) {
  const [mode, setMode] = useState<Mode1575>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1575(937, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1575.Compact ? Mode1575.Expanded : Mode1575.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1575.Hidden) return null;

  return (
    <section className={classNames('component-1575', className, mode === Mode1575.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1575.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4726 id={id + '-4726'} depth={depth + 1} onSelect={onSelect} />
        <Component4727 id={id + '-4727'} depth={depth + 1} onSelect={onSelect} />
        <Component4728 id={id + '-4728'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
