import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1246 } from '../c12/c1246';
import { Component1247 } from '../c12/c1247';
import { Component1248 } from '../c12/c1248';

interface Item415<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode415 { Compact, Expanded, Hidden }

export interface Component415Props extends BaseProps {
  label?: string;
  initialMode?: Mode415;
  children?: ReactNode;
}

function computeItems415(seed: number, size: number): Item415[] {
  const items: Item415[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 49) % 997 });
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

export function Component415({ id, depth, className, onSelect, label = 'Component 415', initialMode = Mode415.Compact }: Component415Props) {
  const [mode, setMode] = useState<Mode415>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems415(49, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode415.Compact ? Mode415.Expanded : Mode415.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode415.Hidden) return null;

  return (
    <section className={classNames('component-415', className, mode === Mode415.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode415.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1246 id={id + '-1246'} depth={depth + 1} onSelect={onSelect} />
        <Component1247 id={id + '-1247'} depth={depth + 1} onSelect={onSelect} />
        <Component1248 id={id + '-1248'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
