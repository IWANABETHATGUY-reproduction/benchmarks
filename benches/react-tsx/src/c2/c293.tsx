import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component880 } from '../c8/c880';
import { Component881 } from '../c8/c881';
import { Component882 } from '../c8/c882';

interface Item293<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode293 { Compact, Expanded, Hidden }

export interface Component293Props extends BaseProps {
  label?: string;
  initialMode?: Mode293;
  children?: ReactNode;
}

function computeItems293(seed: number, size: number): Item293[] {
  const items: Item293[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 584) % 997 });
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

export function Component293({ id, depth, className, onSelect, label = 'Component 293', initialMode = Mode293.Compact }: Component293Props) {
  const [mode, setMode] = useState<Mode293>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems293(584, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode293.Compact ? Mode293.Expanded : Mode293.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode293.Hidden) return null;

  return (
    <section className={classNames('component-293', className, mode === Mode293.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode293.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component880 id={id + '-880'} depth={depth + 1} onSelect={onSelect} />
        <Component881 id={id + '-881'} depth={depth + 1} onSelect={onSelect} />
        <Component882 id={id + '-882'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
