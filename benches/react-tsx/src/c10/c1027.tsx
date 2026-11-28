import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3082 } from '../c30/c3082';
import { Component3083 } from '../c30/c3083';
import { Component3084 } from '../c30/c3084';

interface Item1027<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1027 { Compact, Expanded, Hidden }

export interface Component1027Props extends BaseProps {
  label?: string;
  initialMode?: Mode1027;
  children?: ReactNode;
}

function computeItems1027(seed: number, size: number): Item1027[] {
  const items: Item1027[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 658) % 997 });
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

export function Component1027({ id, depth, className, onSelect, label = 'Component 1027', initialMode = Mode1027.Compact }: Component1027Props) {
  const [mode, setMode] = useState<Mode1027>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1027(658, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1027.Compact ? Mode1027.Expanded : Mode1027.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1027.Hidden) return null;

  return (
    <section className={classNames('component-1027', className, mode === Mode1027.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1027.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3082 id={id + '-3082'} depth={depth + 1} onSelect={onSelect} />
        <Component3083 id={id + '-3083'} depth={depth + 1} onSelect={onSelect} />
        <Component3084 id={id + '-3084'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
