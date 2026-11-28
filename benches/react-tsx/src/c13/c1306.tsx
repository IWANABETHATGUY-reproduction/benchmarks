import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3919 } from '../c39/c3919';
import { Component3920 } from '../c39/c3920';
import { Component3921 } from '../c39/c3921';

interface Item1306<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1306 { Compact, Expanded, Hidden }

export interface Component1306Props extends BaseProps {
  label?: string;
  initialMode?: Mode1306;
  children?: ReactNode;
}

function computeItems1306(seed: number, size: number): Item1306[] {
  const items: Item1306[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 547) % 997 });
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

export function Component1306({ id, depth, className, onSelect, label = 'Component 1306', initialMode = Mode1306.Compact }: Component1306Props) {
  const [mode, setMode] = useState<Mode1306>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1306(547, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1306.Compact ? Mode1306.Expanded : Mode1306.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1306.Hidden) return null;

  return (
    <section className={classNames('component-1306', className, mode === Mode1306.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1306.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3919 id={id + '-3919'} depth={depth + 1} onSelect={onSelect} />
        <Component3920 id={id + '-3920'} depth={depth + 1} onSelect={onSelect} />
        <Component3921 id={id + '-3921'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
