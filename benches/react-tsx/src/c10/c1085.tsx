import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3256 } from '../c32/c3256';
import { Component3257 } from '../c32/c3257';
import { Component3258 } from '../c32/c3258';

interface Item1085<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1085 { Compact, Expanded, Hidden }

export interface Component1085Props extends BaseProps {
  label?: string;
  initialMode?: Mode1085;
  children?: ReactNode;
}

function computeItems1085(seed: number, size: number): Item1085[] {
  const items: Item1085[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 619) % 997 });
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

export function Component1085({ id, depth, className, onSelect, label = 'Component 1085', initialMode = Mode1085.Compact }: Component1085Props) {
  const [mode, setMode] = useState<Mode1085>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1085(619, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1085.Compact ? Mode1085.Expanded : Mode1085.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1085.Hidden) return null;

  return (
    <section className={classNames('component-1085', className, mode === Mode1085.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1085.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3256 id={id + '-3256'} depth={depth + 1} onSelect={onSelect} />
        <Component3257 id={id + '-3257'} depth={depth + 1} onSelect={onSelect} />
        <Component3258 id={id + '-3258'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
