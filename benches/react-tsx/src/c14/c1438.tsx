import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4315 } from '../c43/c4315';
import { Component4316 } from '../c43/c4316';
import { Component4317 } from '../c43/c4317';

interface Item1438<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1438 { Compact, Expanded, Hidden }

export interface Component1438Props extends BaseProps {
  label?: string;
  initialMode?: Mode1438;
  children?: ReactNode;
}

function computeItems1438(seed: number, size: number): Item1438[] {
  const items: Item1438[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 978) % 997 });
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

export function Component1438({ id, depth, className, onSelect, label = 'Component 1438', initialMode = Mode1438.Compact }: Component1438Props) {
  const [mode, setMode] = useState<Mode1438>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1438(978, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1438.Compact ? Mode1438.Expanded : Mode1438.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1438.Hidden) return null;

  return (
    <section className={classNames('component-1438', className, mode === Mode1438.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1438.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4315 id={id + '-4315'} depth={depth + 1} onSelect={onSelect} />
        <Component4316 id={id + '-4316'} depth={depth + 1} onSelect={onSelect} />
        <Component4317 id={id + '-4317'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
