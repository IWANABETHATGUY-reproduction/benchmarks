import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3838 } from '../c38/c3838';
import { Component3839 } from '../c38/c3839';
import { Component3840 } from '../c38/c3840';

interface Item1279<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1279 { Compact, Expanded, Hidden }

export interface Component1279Props extends BaseProps {
  label?: string;
  initialMode?: Mode1279;
  children?: ReactNode;
}

function computeItems1279(seed: number, size: number): Item1279[] {
  const items: Item1279[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 355) % 997 });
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

export function Component1279({ id, depth, className, onSelect, label = 'Component 1279', initialMode = Mode1279.Compact }: Component1279Props) {
  const [mode, setMode] = useState<Mode1279>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1279(355, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1279.Compact ? Mode1279.Expanded : Mode1279.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1279.Hidden) return null;

  return (
    <section className={classNames('component-1279', className, mode === Mode1279.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1279.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3838 id={id + '-3838'} depth={depth + 1} onSelect={onSelect} />
        <Component3839 id={id + '-3839'} depth={depth + 1} onSelect={onSelect} />
        <Component3840 id={id + '-3840'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
