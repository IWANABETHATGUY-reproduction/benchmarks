import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2302 } from '../c23/c2302';
import { Component2303 } from '../c23/c2303';
import { Component2304 } from '../c23/c2304';

interface Item767<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode767 { Compact, Expanded, Hidden }

export interface Component767Props extends BaseProps {
  label?: string;
  initialMode?: Mode767;
  children?: ReactNode;
}

function computeItems767(seed: number, size: number): Item767[] {
  const items: Item767[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 548) % 997 });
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

export function Component767({ id, depth, className, onSelect, label = 'Component 767', initialMode = Mode767.Compact }: Component767Props) {
  const [mode, setMode] = useState<Mode767>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems767(548, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode767.Compact ? Mode767.Expanded : Mode767.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode767.Hidden) return null;

  return (
    <section className={classNames('component-767', className, mode === Mode767.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode767.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2302 id={id + '-2302'} depth={depth + 1} onSelect={onSelect} />
        <Component2303 id={id + '-2303'} depth={depth + 1} onSelect={onSelect} />
        <Component2304 id={id + '-2304'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
