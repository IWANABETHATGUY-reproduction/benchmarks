import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component781 } from '../c7/c781';
import { Component782 } from '../c7/c782';
import { Component783 } from '../c7/c783';

interface Item260<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode260 { Compact, Expanded, Hidden }

export interface Component260Props extends BaseProps {
  label?: string;
  initialMode?: Mode260;
  children?: ReactNode;
}

function computeItems260(seed: number, size: number): Item260[] {
  const items: Item260[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 336) % 997 });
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

export function Component260({ id, depth, className, onSelect, label = 'Component 260', initialMode = Mode260.Compact }: Component260Props) {
  const [mode, setMode] = useState<Mode260>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems260(336, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode260.Compact ? Mode260.Expanded : Mode260.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode260.Hidden) return null;

  return (
    <section className={classNames('component-260', className, mode === Mode260.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode260.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component781 id={id + '-781'} depth={depth + 1} onSelect={onSelect} />
        <Component782 id={id + '-782'} depth={depth + 1} onSelect={onSelect} />
        <Component783 id={id + '-783'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
