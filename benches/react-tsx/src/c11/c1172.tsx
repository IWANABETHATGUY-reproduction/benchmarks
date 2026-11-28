import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3517 } from '../c35/c3517';
import { Component3518 } from '../c35/c3518';
import { Component3519 } from '../c35/c3519';

interface Item1172<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1172 { Compact, Expanded, Hidden }

export interface Component1172Props extends BaseProps {
  label?: string;
  initialMode?: Mode1172;
  children?: ReactNode;
}

function computeItems1172(seed: number, size: number): Item1172[] {
  const items: Item1172[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 913) % 997 });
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

export function Component1172({ id, depth, className, onSelect, label = 'Component 1172', initialMode = Mode1172.Compact }: Component1172Props) {
  const [mode, setMode] = useState<Mode1172>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1172(913, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1172.Compact ? Mode1172.Expanded : Mode1172.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1172.Hidden) return null;

  return (
    <section className={classNames('component-1172', className, mode === Mode1172.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1172.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3517 id={id + '-3517'} depth={depth + 1} onSelect={onSelect} />
        <Component3518 id={id + '-3518'} depth={depth + 1} onSelect={onSelect} />
        <Component3519 id={id + '-3519'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
