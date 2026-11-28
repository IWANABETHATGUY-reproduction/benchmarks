import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1 } from './c1';
import { Component2 } from './c2';
import { Component3 } from './c3';

interface Item0<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode0 { Compact, Expanded, Hidden }

export interface Component0Props extends BaseProps {
  label?: string;
  initialMode?: Mode0;
  children?: ReactNode;
}

function computeItems0(seed: number, size: number): Item0[] {
  const items: Item0[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 627) % 997 });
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

export function Component0({ id, depth, className, onSelect, label = 'Component 0', initialMode = Mode0.Compact }: Component0Props) {
  const [mode, setMode] = useState<Mode0>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems0(627, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode0.Compact ? Mode0.Expanded : Mode0.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode0.Hidden) return null;

  return (
    <section className={classNames('component-0', className, mode === Mode0.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode0.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1 id={id + '-1'} depth={depth + 1} onSelect={onSelect} />
        <Component2 id={id + '-2'} depth={depth + 1} onSelect={onSelect} />
        <Component3 id={id + '-3'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
