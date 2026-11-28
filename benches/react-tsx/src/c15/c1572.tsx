import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4717 } from '../c47/c4717';
import { Component4718 } from '../c47/c4718';
import { Component4719 } from '../c47/c4719';

interface Item1572<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1572 { Compact, Expanded, Hidden }

export interface Component1572Props extends BaseProps {
  label?: string;
  initialMode?: Mode1572;
  children?: ReactNode;
}

function computeItems1572(seed: number, size: number): Item1572[] {
  const items: Item1572[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 255) % 997 });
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

export function Component1572({ id, depth, className, onSelect, label = 'Component 1572', initialMode = Mode1572.Compact }: Component1572Props) {
  const [mode, setMode] = useState<Mode1572>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1572(255, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1572.Compact ? Mode1572.Expanded : Mode1572.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1572.Hidden) return null;

  return (
    <section className={classNames('component-1572', className, mode === Mode1572.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1572.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4717 id={id + '-4717'} depth={depth + 1} onSelect={onSelect} />
        <Component4718 id={id + '-4718'} depth={depth + 1} onSelect={onSelect} />
        <Component4719 id={id + '-4719'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
