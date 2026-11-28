import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4162 } from '../c41/c4162';
import { Component4163 } from '../c41/c4163';
import { Component4164 } from '../c41/c4164';

interface Item1387<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1387 { Compact, Expanded, Hidden }

export interface Component1387Props extends BaseProps {
  label?: string;
  initialMode?: Mode1387;
  children?: ReactNode;
}

function computeItems1387(seed: number, size: number): Item1387[] {
  const items: Item1387[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 74) % 997 });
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

export function Component1387({ id, depth, className, onSelect, label = 'Component 1387', initialMode = Mode1387.Compact }: Component1387Props) {
  const [mode, setMode] = useState<Mode1387>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1387(74, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1387.Compact ? Mode1387.Expanded : Mode1387.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1387.Hidden) return null;

  return (
    <section className={classNames('component-1387', className, mode === Mode1387.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1387.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4162 id={id + '-4162'} depth={depth + 1} onSelect={onSelect} />
        <Component4163 id={id + '-4163'} depth={depth + 1} onSelect={onSelect} />
        <Component4164 id={id + '-4164'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
