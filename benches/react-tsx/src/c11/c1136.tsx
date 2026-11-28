import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3409 } from '../c34/c3409';
import { Component3410 } from '../c34/c3410';
import { Component3411 } from '../c34/c3411';

interface Item1136<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1136 { Compact, Expanded, Hidden }

export interface Component1136Props extends BaseProps {
  label?: string;
  initialMode?: Mode1136;
  children?: ReactNode;
}

function computeItems1136(seed: number, size: number): Item1136[] {
  const items: Item1136[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 269) % 997 });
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

export function Component1136({ id, depth, className, onSelect, label = 'Component 1136', initialMode = Mode1136.Compact }: Component1136Props) {
  const [mode, setMode] = useState<Mode1136>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1136(269, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1136.Compact ? Mode1136.Expanded : Mode1136.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1136.Hidden) return null;

  return (
    <section className={classNames('component-1136', className, mode === Mode1136.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1136.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3409 id={id + '-3409'} depth={depth + 1} onSelect={onSelect} />
        <Component3410 id={id + '-3410'} depth={depth + 1} onSelect={onSelect} />
        <Component3411 id={id + '-3411'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
