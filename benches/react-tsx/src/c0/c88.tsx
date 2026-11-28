import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component265 } from '../c2/c265';
import { Component266 } from '../c2/c266';
import { Component267 } from '../c2/c267';

interface Item88<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode88 { Compact, Expanded, Hidden }

export interface Component88Props extends BaseProps {
  label?: string;
  initialMode?: Mode88;
  children?: ReactNode;
}

function computeItems88(seed: number, size: number): Item88[] {
  const items: Item88[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 303) % 997 });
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

export function Component88({ id, depth, className, onSelect, label = 'Component 88', initialMode = Mode88.Compact }: Component88Props) {
  const [mode, setMode] = useState<Mode88>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems88(303, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode88.Compact ? Mode88.Expanded : Mode88.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode88.Hidden) return null;

  return (
    <section className={classNames('component-88', className, mode === Mode88.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode88.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component265 id={id + '-265'} depth={depth + 1} onSelect={onSelect} />
        <Component266 id={id + '-266'} depth={depth + 1} onSelect={onSelect} />
        <Component267 id={id + '-267'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
