import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3940 } from '../c39/c3940';
import { Component3941 } from '../c39/c3941';
import { Component3942 } from '../c39/c3942';

interface Item1313<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1313 { Compact, Expanded, Hidden }

export interface Component1313Props extends BaseProps {
  label?: string;
  initialMode?: Mode1313;
  children?: ReactNode;
}

function computeItems1313(seed: number, size: number): Item1313[] {
  const items: Item1313[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 791) % 997 });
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

export function Component1313({ id, depth, className, onSelect, label = 'Component 1313', initialMode = Mode1313.Compact }: Component1313Props) {
  const [mode, setMode] = useState<Mode1313>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1313(791, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1313.Compact ? Mode1313.Expanded : Mode1313.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1313.Hidden) return null;

  return (
    <section className={classNames('component-1313', className, mode === Mode1313.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1313.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3940 id={id + '-3940'} depth={depth + 1} onSelect={onSelect} />
        <Component3941 id={id + '-3941'} depth={depth + 1} onSelect={onSelect} />
        <Component3942 id={id + '-3942'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
