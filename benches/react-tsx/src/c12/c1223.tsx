import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3670 } from '../c36/c3670';
import { Component3671 } from '../c36/c3671';
import { Component3672 } from '../c36/c3672';

interface Item1223<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1223 { Compact, Expanded, Hidden }

export interface Component1223Props extends BaseProps {
  label?: string;
  initialMode?: Mode1223;
  children?: ReactNode;
}

function computeItems1223(seed: number, size: number): Item1223[] {
  const items: Item1223[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 848) % 997 });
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

export function Component1223({ id, depth, className, onSelect, label = 'Component 1223', initialMode = Mode1223.Compact }: Component1223Props) {
  const [mode, setMode] = useState<Mode1223>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1223(848, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1223.Compact ? Mode1223.Expanded : Mode1223.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1223.Hidden) return null;

  return (
    <section className={classNames('component-1223', className, mode === Mode1223.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1223.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3670 id={id + '-3670'} depth={depth + 1} onSelect={onSelect} />
        <Component3671 id={id + '-3671'} depth={depth + 1} onSelect={onSelect} />
        <Component3672 id={id + '-3672'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
