import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4168 } from '../c41/c4168';
import { Component4169 } from '../c41/c4169';
import { Component4170 } from '../c41/c4170';

interface Item1389<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1389 { Compact, Expanded, Hidden }

export interface Component1389Props extends BaseProps {
  label?: string;
  initialMode?: Mode1389;
  children?: ReactNode;
}

function computeItems1389(seed: number, size: number): Item1389[] {
  const items: Item1389[] = [];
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

export function Component1389({ id, depth, className, onSelect, label = 'Component 1389', initialMode = Mode1389.Compact }: Component1389Props) {
  const [mode, setMode] = useState<Mode1389>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1389(619, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1389.Compact ? Mode1389.Expanded : Mode1389.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1389.Hidden) return null;

  return (
    <section className={classNames('component-1389', className, mode === Mode1389.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1389.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4168 id={id + '-4168'} depth={depth + 1} onSelect={onSelect} />
        <Component4169 id={id + '-4169'} depth={depth + 1} onSelect={onSelect} />
        <Component4170 id={id + '-4170'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
