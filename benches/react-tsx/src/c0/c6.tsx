import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component19 } from './c19';
import { Component20 } from './c20';
import { Component21 } from './c21';

interface Item6<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode6 { Compact, Expanded, Hidden }

export interface Component6Props extends BaseProps {
  label?: string;
  initialMode?: Mode6;
  children?: ReactNode;
}

function computeItems6(seed: number, size: number): Item6[] {
  const items: Item6[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 612) % 997 });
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

export function Component6({ id, depth, className, onSelect, label = 'Component 6', initialMode = Mode6.Compact }: Component6Props) {
  const [mode, setMode] = useState<Mode6>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems6(612, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode6.Compact ? Mode6.Expanded : Mode6.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode6.Hidden) return null;

  return (
    <section className={classNames('component-6', className, mode === Mode6.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode6.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component19 id={id + '-19'} depth={depth + 1} onSelect={onSelect} />
        <Component20 id={id + '-20'} depth={depth + 1} onSelect={onSelect} />
        <Component21 id={id + '-21'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
